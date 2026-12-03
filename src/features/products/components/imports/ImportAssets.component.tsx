"use client";
import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import type { ChangeEventHandler } from "react";
import { SafeImage } from "@/shared/components/media/SafeImage.component";
import type { ImportAsset } from "../../types/imports/import.types";
import { importStyles as s } from "../../styles/imports/importWorkspace.styles";
function AssetGallery({ assets }: { assets: ImportAsset[] }) {
  const items = assets.map(({ filename, url }) => ({
    id: filename,
    url,
    alt: filename,
  }));
  return assets.map((asset, index) => (
    <figure key={asset.filename}>
      <ImageViewerTrigger items={items} index={index} title={asset.filename}>
        <SafeImage
          src={asset.url}
          alt={asset.filename}
          width={160}
          height={160}
          className={s.image}
        />
      </ImageViewerTrigger>
      <figcaption className={s.filename}>{asset.filename}</figcaption>
    </figure>
  ));
}
function UploadErrors({ errors }: { errors: string[] }) {
  return errors.map((error, i) => (
    <p className={s.error} key={i}>
      {error}
    </p>
  ));
}
export function ImportAssets({
  assets,
  unused,
  onChange,
  disabled,
  progress,
  errors,
}: {
  assets: ImportAsset[];
  unused: string[];
  onChange: ChangeEventHandler<HTMLInputElement>;
  disabled: boolean;
  progress: string;
  errors: string[];
}) {
  return (
    <section className={s.card} aria-labelledby="import-assets-title">
      <h2 id="import-assets-title" className={s.heading}>
        3. Upload image files
      </h2>
      <p className={s.hint}>
        Choose JPG, PNG or WebP files (up to 5MB each). Match filenames in
        images / variantImages, separated by |. The first image becomes primary.
        Rename files with duplicate names before uploading. Selecting a
        previously uploaded filename replaces that file for this session;
        validate again afterwards.
      </p>
      <label className={s.label}>
        Choose image files
        <input
          className={s.input}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={onChange}
          disabled={disabled}
        />
      </label>
      <label className={s.label}>
        Or choose an image folder
        <input
          className={s.input}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          {...{ webkitdirectory: "" }}
          onChange={onChange}
          disabled={disabled}
        />
      </label>
      <p role="status" className={s.hint}>
        {progress ||
          `${assets.length} images uploaded and saved to this session`}
      </p>
      <UploadErrors errors={errors} />
      <div className={s.gallery}>
        <AssetGallery assets={assets} />
      </div>
      {unused.length ? (
        <p className={s.warning}>
          Unassigned files: {unused.join(", ")}. These files will not be
          attached to a product.
        </p>
      ) : null}
    </section>
  );
}
