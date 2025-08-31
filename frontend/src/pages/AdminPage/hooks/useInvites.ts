import { InviteDto, InvitesApiService } from 'core/api';
import { useLoading } from 'hooks';
import { useCallback, useEffect, useState } from 'react';

export const useInvites = () => {
    const { loading, startLoad, stopLoad } = useLoading();

    const [invites, setInvites] = useState<InviteDto[]>([]);

    const fetchInvites = useCallback(async () => {
        startLoad();

        try {
            const { data } = await InvitesApiService.getInvites();
            setInvites(data);
        } catch (error) {
            console.error(error);
        } finally {
            stopLoad();
        }
    }, []);

    const createInvite = useCallback(async () => {
        startLoad();

        try {
            await InvitesApiService.createInvite();
            fetchInvites();
        } catch (error) {
            console.error(error);
        } finally {
            stopLoad();
        }
    }, []);

    useEffect(() => {
        fetchInvites();
    }, []);

    return {
        invites,
        invitesLoading: loading,
        fetchInvites,
        createInvite,
    };
};
