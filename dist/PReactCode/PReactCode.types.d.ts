import type { PBoxProps } from '../PBox';
export interface PReactCodeProps extends Omit<PBoxProps, 'children' | 'content'> {
    name: string;
    content?: string | number;
    props?: {
        [key: string]: any;
    };
}
