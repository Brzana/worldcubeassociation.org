import React, { useCallback, useState } from 'react';
import {
  Form,
  Header,
  Image,
  Message,
} from 'semantic-ui-react';
import { useMutation } from '@tanstack/react-query';
import I18n from '../../lib/i18n';
import { competitionLogoUrl } from '../../lib/requests/routes.js.erb';
import { fetchJsonOrError } from '../../lib/requests/fetchWithAuthenticityToken';
import { avatarImageTypes as webImageTypes } from '../../lib/wca-data.js.erb';
import Loading from '../Requests/Loading';
import { logoDataQueryKey, useLogoData, useQueryDataSetter } from './api';

function uploadLogo({ compId, image }) {
  const formData = new FormData();
  formData.append('image', image);

  // No JSON Content-Type header here: the browser has to set the multipart boundary itself.
  return fetchJsonOrError(competitionLogoUrl(compId), {
    method: 'PATCH',
    body: formData,
  }).then((raw) => raw.data);
}

function removeLogo({ compId }) {
  return fetchJsonOrError(competitionLogoUrl(compId), {
    method: 'DELETE',
  }).then((raw) => raw.data);
}

function errorMessages(error) {
  return error.json?.errors || [error.message];
}

export default function CompetitionLogo({ competitionId }) {
  const {
    data: logoData,
    isLoading,
  } = useLogoData(competitionId);

  const setLogoData = useQueryDataSetter(logoDataQueryKey(competitionId));

  // Browser file choosers specifically need the empty string to clear the input
  const [selectedFile, setSelectedFile] = useState('');
  const clearSelectedFile = useCallback(() => setSelectedFile(''), []);

  const uploadMutation = useMutation({
    mutationFn: uploadLogo,
    onSuccess: (respData) => {
      setLogoData(respData);
      clearSelectedFile();
    },
    onError: clearSelectedFile,
  });

  const removeMutation = useMutation({
    mutationFn: removeLogo,
    onSuccess: setLogoData,
  });

  const { mutate: mutateUpload } = uploadMutation;
  const { mutate: mutateRemove } = removeMutation;

  const handleSelectedImage = useCallback((evt, { value }) => {
    setSelectedFile(value);
    mutateUpload({ compId: competitionId, image: evt.target.files[0] });
  }, [competitionId, mutateUpload]);

  const handleRemove = useCallback(() => {
    mutateRemove({ compId: competitionId });
  }, [competitionId, mutateRemove]);

  if (isLoading) return <Loading />;

  const { logoUrl } = logoData;

  const isSaving = uploadMutation.isPending || removeMutation.isPending;
  const mutationError = uploadMutation.error || removeMutation.error;

  return (
    <>
      <Header>{I18n.t('competitions.competition_form.logo.title')}</Header>
      {logoUrl && <Image src={logoUrl} size="small" rounded bordered />}
      {mutationError && <Message error list={errorMessages(mutationError)} />}
      <Form loading={isSaving}>
        <Form.Input
          type="file"
          label={I18n.t('competitions.competition_form.logo.upload')}
          accept={webImageTypes.join(', ')}
          value={selectedFile}
          onChange={handleSelectedImage}
        />
        <p>{I18n.t('competitions.competition_form.logo.hint')}</p>
        {logoUrl && (
          <Form.Button type="button" negative onClick={handleRemove}>
            {I18n.t('competitions.competition_form.logo.remove')}
          </Form.Button>
        )}
      </Form>
    </>
  );
}
