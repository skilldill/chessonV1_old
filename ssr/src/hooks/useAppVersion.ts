import { useActions } from '@tramvai/state';
import { fetchVersionAction } from 'core/actions';
import { useEffect, useState } from 'react';

export const useAppVersion = () => {
  const [appVersion, setAppVersion] = useState('');

  const fetchAppVersion = useActions(fetchVersionAction);
  const getVersion = async () => {
    const version = await fetchAppVersion();
    if (!!version) setAppVersion(version);
  };

  useEffect(() => {
    getVersion();
  }, [fetchAppVersion]);

  return appVersion;
};
