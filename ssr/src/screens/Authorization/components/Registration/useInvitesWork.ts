import { useNavigate, useUrl } from '@tramvai/module-router';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { InvitesApiService } from 'core/api';
import { useState, useEffect, useMemo } from 'react';

export const useInvitesWork = () => {
  const url = useUrl();
  const [showForm, setShowForm] = useState(false);
  const navigateTo = useNavigate();

  const inviteId = useMemo(() => url.query.invite, []);

  const checkInvite = async (inviteId: string) => {
    try {
      const { data } = await InvitesApiService.checkExistInvite(inviteId);

      if (data) setShowForm(true);
      else navigateTo(ROUTE_NAMES.authorization.replace(':formName', 'login'));
    } catch (error) {
      navigateTo(ROUTE_NAMES.authorization.replace(':formName', 'login'));
    }
  };

  useEffect(() => {
    if (!inviteId)
      navigateTo(ROUTE_NAMES.authorization.replace(':formName', 'login'));

    checkInvite((inviteId as string)!!);
  }, [inviteId]);

  return {
    showForm,
    inviteId,
  };
};
