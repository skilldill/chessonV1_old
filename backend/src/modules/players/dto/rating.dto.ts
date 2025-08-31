export type RatingValue = {
    value: string;
    ratingType: string;
    date: string;
};

export type RatingDto = {
    bullet: RatingValue[];
    blitz: RatingValue[];
    rapid: RatingValue[];
    classic: RatingValue[];
};

export type RatingWithDiffDto = {
    current: number;
    diff: number;
    calibrated: boolean;
};

export type RatingListDto = {
    bullet: RatingWithDiffDto;
    blitz: RatingWithDiffDto;
    rapid: RatingWithDiffDto;
    classic: RatingWithDiffDto;
};
