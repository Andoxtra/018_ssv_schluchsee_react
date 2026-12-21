import type {ClubImage} from "../../data/clubData.ts";
import {photos} from "../../config/imagePaths.ts";
import ImagePlaceholder from "./ImagePlaceholder.tsx";

type ClubPhotoProps = {
    image: ClubImage;
    aspectRatio?: string;
};

// Shows the club photo assigned in clubData, or a placeholder until one exists.
const ClubPhoto = ({image, aspectRatio}: ClubPhotoProps) => (
    <ImagePlaceholder src={image.photo && photos[image.photo]} alt={image.alt} aspectRatio={aspectRatio}/>
);

export default ClubPhoto;
