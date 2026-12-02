"use client";
import { Button } from "@/shared/components/ui/button";
import type {
  ImportAsset,
  ImportDraft,
  ImportGroup,
} from "../../types/imports/import.types";
import { useImageAssignment } from "../../hooks/imports/useImageAssignment.hook";
import { importStyles as s } from "../../styles/imports/importWorkspace.styles";
function AssetOptions({ assets }: { assets: ImportAsset[] }) {
  return assets.map((asset) => (
    <option key={asset.filename} value={asset.filename}>
      {asset.filename}
    </option>
  ));
}
function VariantOptions({ group }: { group: ImportGroup }) {
  return group.variants.map((variant) => (
    <option key={variant.sku} value={variant.sku}>
      {variant.sku}
    </option>
  ));
}
function AssignmentRows({
  state,
  group,
  assets,
  disabled,
}: {
  state: ReturnType<typeof useImageAssignment>;
  group: ImportGroup;
  assets: ImportAsset[];
  disabled: boolean;
}) {
  return state.images.map((image, index) => (
    <div key={index} className={s.assignment}>
      <label className={s.label}>
        {index === 0 ? "Primary image" : `Image ${index + 1}`}
        <select
          className={s.input}
          value={image.filename}
          data-index={index}
          onChange={state.chooseFile}
          disabled={disabled}
        >
          <option value="">Choose an uploaded file</option>
          <AssetOptions assets={assets} />
        </select>
      </label>
      <label className={s.label}>
        Show for
        <select
          className={s.input}
          value={image.sku || ""}
          data-index={index}
          onChange={state.chooseVariant}
          disabled={disabled}
        >
          <option value="">All variants</option>
          <VariantOptions group={group} />
        </select>
      </label>
      <div className={s.controls}>
        <Button
          size="sm"
          variant="outline"
          value={index}
          onClick={state.moveUp}
          disabled={disabled || index === 0}
        >
          Move up
        </Button>
        <Button
          size="sm"
          variant="ghost"
          value={index}
          onClick={state.remove}
          disabled={disabled}
        >
          Remove assignment
        </Button>
      </div>
    </div>
  ));
}
export function ImportImageAssignment({
  group,
  assets,
  overrides,
  assign,
  disabled,
}: {
  group: ImportGroup;
  assets: ImportAsset[];
  overrides: ImportDraft["imageOverrides"];
  assign: (key: string, images: ImportDraft["imageOverrides"][string]) => void;
  disabled: boolean;
}) {
  const state = useImageAssignment(group, overrides, assign);
  return (
    <details className={s.stack}>
      <summary className={s.link}>Assign and order images</summary>
      <p className={s.hint}>
        The first image is primary. Choose a SKU to associate a picture with one
        variant.
      </p>
      <AssignmentRows
        state={state}
        group={group}
        assets={assets}
        disabled={disabled}
      />
      <Button
        variant="outline"
        size="sm"
        onClick={state.add}
        disabled={disabled || state.images.length >= 10}
      >
        Add image assignment
      </Button>
    </details>
  );
}
