import { MAX_MOBILE_WIDTH } from "constants/common.consts";
import { useWindowOffset } from "./useWindowOffset"

export const useIsMobile = () => {
    const { windowWidth } = useWindowOffset();
    return windowWidth < MAX_MOBILE_WIDTH;
}
