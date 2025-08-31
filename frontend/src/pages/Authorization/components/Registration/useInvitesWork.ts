import { ROUTE_NAMES } from 'constants/urls.consts';
import { InvitesApiService } from 'core/api';
import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export const useInvitesWork = () => {
    const [searchParams] = useSearchParams();
    const [showForm, setShowForm] = useState(false);
    const navigateTo = useNavigate();

    const inviteId = useMemo(() => searchParams.get('invite'), []);

    const checkInvite = async (inviteId: string) => {
        try {
            const { data } = await InvitesApiService.checkExistInvite(inviteId);

            if (data) setShowForm(true);
            else
                navigateTo(
                    ROUTE_NAMES.authorization.replace(':formName', 'login')
                );
        } catch (error) {
            navigateTo(ROUTE_NAMES.authorization.replace(':formName', 'login'));
        }
    };

    useEffect(() => {
        if (!inviteId)
            navigateTo(ROUTE_NAMES.authorization.replace(':formName', 'login'));

        checkInvite(inviteId!!);
    }, [inviteId]);

    return {
        showForm,
        inviteId,
    };
};
