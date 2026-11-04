import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field, NativeSelect } from "@/components/primitives";
import { SubmitButton } from "@/components/submit-button";
import { createProductDraft } from "../actions";

/** The "Nieuw product" form; shared with the manual's capture mode. */
export function NewProductForm({
  companies,
  categories,
}: {
  companies: { id: string; name: string }[];
  categories: { id: string; name: string }[];
}) {
  return (
    <Card data-help-id="product-nieuw-formulier">
      <CardContent className="pt-6">
        <form action={createProductDraft} className="space-y-4">
          <Field label="Naam">
            <Input name="name" required placeholder="Werkjas" data-help-id="product-nieuw-naam" />
          </Field>
          <Field label="Bedrijf">
            <NativeSelect name="company_id" required defaultValue="" data-help-id="product-nieuw-bedrijf">
              <option value="" disabled>
                Kies een bedrijf…
              </option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Field label="Categorie" hint="Bepaalt de standaard maten/kleuren en regels.">
            <NativeSelect name="category_id" defaultValue="" data-help-id="product-nieuw-categorie">
              <option value="">Geen categorie</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <SubmitButton>Aanmaken &amp; bewerken</SubmitButton>
        </form>
      </CardContent>
    </Card>
  );
}
