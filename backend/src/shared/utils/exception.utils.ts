import { ExceptionResponseData } from '../models/exception.models';

export const getExceptionData = <Error = any>(
    data: Error,
): ExceptionResponseData<Error> => {
    return { error: data };
};
