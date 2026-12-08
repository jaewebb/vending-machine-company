"use client";

import { Form } from "@base-ui/react/form";
import { type SubmitEvent, useState } from "react";
import { Field } from "~/app/_components/ui/field/field";
import { Input } from "~/app/_components/ui/input/input";
import { TextArea } from "~/app/_components/ui/input/textarea";
import { Select, SelectGrouped } from "~/app/_components/ui/select/select";

import type { SelectItem } from "~/app/types/selectItem";

enum Country {
  Canada = "CA",
  UnitedStates = "US",
}

import type { RouterInputs } from "~/trpc/react";

type CreateLocation = RouterInputs["location"]["create"];
type UpdateLocation = RouterInputs["location"]["update"];

interface LocationFormProps {
  location?: UpdateLocation | null;
  provinces: Array<SelectItem>;
  states: Array<SelectItem>;
  territories: Array<SelectItem>;
  onSubmit: (location: CreateLocation | UpdateLocation) => void;
}

export function LocationForm({
  location,
  provinces,
  states,
  territories,
  onSubmit,
}: LocationFormProps) {
  const [province, setProvince] = useState(location?.province ? location.province : "");
  const [state, setState] = useState(location?.state ? location.state : "");
  const [country, setCountry] = useState(location?.country ? location.country : "CA");
  const [postalCode, setPostalCode] = useState(location?.postalCode ? location.postalCode : "");
  const [zip, setZip] = useState(location?.zip ? location.zip : "");

  const [_loading, setLoading] = useState(false);

  const handleSetCountry = (value: string | null) => {
    if (country === value) return;

    if (value) {
      setPostalCode("");
      setZip("");
      setProvince("");
      setState("");
      setCountry(value);
    }
  };

  const handleSetPostalCode = (value: string) => {
    setZip("");
    setPostalCode(value);
  };

  const handleSetProvince = (value: string | null) => {
    if (value) {
      setState("");
      setProvince(value);
    }
  };

  const handleSetState = (value: string | null) => {
    if (value) {
      setProvince("");
      setState(String(value));
    }
  };

  const handleSetZip = (value: string) => {
    setPostalCode("");
    setZip(value);
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const locationData = {
      name: formData.get("name") as string,
      streetNumber: formData.get("streetNumber") as string,
      streetName: formData.get("streetName") as string,
      unitSuite: formData.get("unitSuite") as string | undefined,
      floorLevel: formData.get("floorLevel") as string | undefined,
      suffix: formData.get("suffix") as string | undefined,
      city: formData.get("city") as string,
      province: formData.get("province") as string | undefined,
      state: formData.get("state") as string | undefined,
      country: formData.get("country") as string,
      postalCode: formData.get("postalCode") as string | undefined,
      zip: formData.get("zip") as string | undefined,
      description: formData.get("description") as string | undefined,
    };

    if (
      locationData.name &&
      locationData.streetNumber &&
      locationData.streetName &&
      locationData.city &&
      (locationData.province || locationData.state) &&
      (locationData.postalCode || locationData.zip) &&
      locationData.country
    ) {
      onSubmit(locationData);
    }

    setLoading(false);
  };

  return (
    <Form
      className="flex flex-col lg:gap-4 gap-2 w-full"
      id="location-form"
      onSubmit={(e) => handleSubmit(e)}
    >
      <div className="lg:w-1/2 w-full 2xl:pr-2 pr-0">
        <Field error="Name is required" label="Location Name" required>
          <Input
            defaultValue={location?.name ? location.name : ""}
            name="name"
            placeholder="Give a name or label to this location"
            required
          />
        </Field>
      </div>

      <div className="flex 3xl:flex-row flex-col lg:gap-4 gap-2">
        <div className="flex lg:flex-row flex-col lg:gap-4 gap-2 w-full">
          <div className="flex sm:flex-row flex-col lg:gap-4 gap-2 w-full">
            <Field label="Unit/Suite">
              <Input
                defaultValue={location?.unitSuite ? location.unitSuite : ""}
                name="unitSuite"
              />
            </Field>
            <Field error="Street number is required" label="Street Number" required>
              <Input
                defaultValue={location?.streetNumber ? location.streetNumber : ""}
                name="streetNumber"
                required
              />
            </Field>
          </div>
          <div className="flex sm:flex-row flex-col lg:gap-4 gap-2 w-full">
            <div className="w-full">
              <Field error="Street name is required" label="Street Name" required>
                <Input
                  defaultValue={location?.streetName ? location.streetName : ""}
                  name="streetName"
                  required
                />
              </Field>
            </div>
            <div className="flex sm:flex-row flex-col lg:gap-4 gap-2 w-full">
              <Field label="Suffix">
                <Input defaultValue={location?.suffix ? location.suffix : ""} name="suffix" />
              </Field>
              <Field label="Floor/Level">
                <Input
                  defaultValue={location?.floorLevel ? location.floorLevel : ""}
                  name="floorLevel"
                />
              </Field>
            </div>
          </div>
        </div>
      </div>

      <div className="flex 2xl:flex-row flex-col lg:gap-4 gap-2">
        <div className="flex lg:flex-row flex-col lg:gap-4 gap-2 2xl:w-1/2 w-full">
          <Field error="City is required" label="City" required>
            <Input defaultValue={location?.city ? location.city : ""} name="city" required />
          </Field>

          {country === Country.Canada && (
            <Field
              error="Province/Territory is required"
              label="Province/Territory"
              nativeLabel={false}
              required
            >
              <SelectGrouped
                name="province"
                onValueChange={(province) => handleSetProvince(province)}
                options={[
                  { label: "Provinces", items: provinces },
                  { label: "Territories", items: territories },
                ]}
                required
                value={province}
              />
            </Field>
          )}
          {country === Country.UnitedStates && (
            <Field error="State is required" label="State" nativeLabel={false} required>
              <Select
                name="state"
                onValueChange={(state) => handleSetState(state)}
                options={states}
                required
                value={state}
              />
            </Field>
          )}
        </div>
        <div className="flex lg:flex-row flex-col lg:gap-4 gap-2 2xl:w-1/2 w-full">
          <Field error="Country is required" label="Country" nativeLabel={false} required>
            <Select
              name="country"
              onValueChange={(country) => handleSetCountry(country)}
              options={[
                { label: "Canada", value: "CA" },
                { label: "United States", value: "US" },
              ]}
              required
              value={country}
            />
          </Field>

          {country === Country.Canada && (
            <Field error="Postal Code is required" label="Postal Code" required>
              <Input
                name="postalCode"
                onValueChange={handleSetPostalCode}
                required
                value={postalCode}
              />
            </Field>
          )}

          {country === Country.UnitedStates && (
            <Field error="Zip code is required" label="Zip Code" required>
              <Input name="zip" onValueChange={handleSetZip} required value={zip} />
            </Field>
          )}
        </div>
      </div>

      <TextArea
        defaultValue={location?.description ? location.description : ""}
        label="Description"
        name="description"
      />
    </Form>
  );
}
