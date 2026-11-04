import {
  Package,
  LayoutDashboard,
  Palette,
  UserCog,
  ClipboardList,
  Images,
  MapPin,
  Plug,
} from "lucide-react";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";

/** The tab strip of a company page; shared with the manual's capture mode. */
export function CompanyTabsList() {
  return (
    <TabsList data-help-id="bedrijf-tabs">
      <TabsTrigger value="overview">
        <LayoutDashboard className="h-4 w-4" /> Overzicht
      </TabsTrigger>
      <TabsTrigger value="branding">
        <Palette className="h-4 w-4" /> Instellingen en huisstijl
      </TabsTrigger>
      <TabsTrigger value="products">
        <Package className="h-4 w-4" /> Producten
      </TabsTrigger>
      <TabsTrigger value="personeel">
        <UserCog className="h-4 w-4" /> Personeel
      </TabsTrigger>
      <TabsTrigger value="bestellingen">
        <ClipboardList className="h-4 w-4" /> Bestellingen
      </TabsTrigger>
      <TabsTrigger value="addresses">
        <MapPin className="h-4 w-4" /> Leveradressen
      </TabsTrigger>
      <TabsTrigger value="jamespro">
        <Plug className="h-4 w-4" /> JamesPRO
      </TabsTrigger>
      <TabsTrigger value="media">
        <Images className="h-4 w-4" /> Startpagina
      </TabsTrigger>
    </TabsList>
  );
}
