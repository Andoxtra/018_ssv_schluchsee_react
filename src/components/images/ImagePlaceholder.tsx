import type {CSSProperties} from "react";
import colorConfig from "../../config/colorConfig.ts";

type ImagePlaceholderProps = {
    src?: string;
    alt: string;
    label?: string;
    aspectRatio?: string;
};

const ImagePlaceholder = ({src, alt, label = "Bild folgt", aspectRatio = "4 / 3"}: ImagePlaceholderProps) => {
    const base: CSSProperties = {width: "100%", aspectRatio, borderRadius: 8, display: "block"};
    if (src) return <img src={src} alt={alt} loading="lazy" decoding="async" style={{...base, objectFit: "cover"}}/>;
    return (
        <div role="img" aria-label={`${alt} (${label})`} style={{
            ...base,
            background: colorConfig.surfaceAlt,
            border: `1px dashed ${colorConfig.borderStrong}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: colorConfig.textMuted,
            fontSize: "0.875rem",
            fontWeight: 500,
        }}>
            {label}
        </div>
    );
};

export default ImagePlaceholder;
