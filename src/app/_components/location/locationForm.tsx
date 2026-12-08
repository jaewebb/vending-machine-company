"use client";

import { type SubmitEvent, useState } from "react";

import { TextArea } from "~/app/_components/ui/input/textarea";
import { TextInput } from "~/app/_components/ui/input/textInput";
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

  const [cityError, setCityError] = useState("");
  const [_countryError, setCountryError] = useState("");
  const [nameError, setNameError] = useState("");
  const [postalCodeError, setPostalCodeError] = useState("");
  const [_provinceError, setProvinceError] = useState("");
  const [_stateError, setStateError] = useState("");
  const [streetNameError, setStreetNameError] = useState("");
  const [streetNumberError, setStreetNumberError] = useState("");
  const [zipError, setZipError] = useState("");

  const handleSetCountry = (value: string | number | null) => {
    if (country === value) return;

    if (value) {
      setPostalCode("");
      setZip("");
      setProvince("");
      setState("");
      setCountry(String(value));
    }
  };

  const handleSetPostalCode = (value: string) => {
    setZip("");
    setPostalCode(value);
  };

  const handleSetProvince = (value: string | number | null) => {
    if (value) {
      setState("");
      setProvince(String(value));
    }
  };

  const handleSetState = (value: string | number | null) => {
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

    if (!locationData.name) {
      setNameError("Name is required");
    }
    if (!locationData.streetNumber) {
      setStreetNumberError("Street number is required");
    }
    if (!locationData.streetName) {
      setStreetNameError("Street name is required");
    }
    if (!locationData.city) {
      setCityError("City is required");
    }
    if (!locationData.province) {
      setProvinceError("Province is required");
    }
    if (!locationData.state) {
      setStateError("State is required");
    }
    if (!locationData.postalCode) {
      setPostalCodeError("Postal Code is required");
    }
    if (!locationData.zip) {
      setZipError("Zip Code is required");
    }

    if (
      locationData.name &&
      locationData.streetNumber &&
      locationData.streetName &&
      locationData.city &&
      (locationData.province || locationData.state) &&
      (locationData.postalCode || locationData.zip) &&
      locationData.country
    ) {
      setNameError("");
      setStreetNumberError("");
      setStreetNameError("");
      setCityError("");
      setCountryError("");

      onSubmit(locationData);
    }
  };

  return (
    <form
      className="flex flex-col lg:gap-4 gap-2 w-full"
      id="location-form"
      onSubmit={(e) => handleSubmit(e)}
    >
      <div className="lg:w-1/2 w-full 2xl:pr-2 pr-0">
        <TextInput
          defaultValue={location?.name ? location.name : ""}
          error={nameError}
          id="name"
          kind={nameError ? "error" : "default"}
          label="Location Name"
          name="name"
          placeholder="Give a name or label to this location"
          required
        />
      </div>

      <div className="flex 3xl:flex-row flex-col lg:gap-4 gap-2">
        <div className="flex lg:flex-row flex-col lg:gap-4 gap-2 3xl:w-2/3 w-full">
          <div className="flex sm:flex-row flex-col lg:gap-4 gap-2 3xl:w-2/3 lg:w-1/2 w-full">
            <TextInput
              defaultValue={location?.unitSuite ? location.unitSuite : ""}
              id="unitSuite"
              label="Unit/Suite"
              name="unitSuite"
            />
            <TextInput
              defaultValue={location?.streetNumber ? location.streetNumber : ""}
              error={streetNumberError}
              id="streetNumber"
              kind={streetNumberError ? "error" : "default"}
              label="Street Number"
              name="streetNumber"
              required
            />
          </div>
          <div className="3xl:w-1/3 lg:w-1/2 w-full">
            <TextInput
              defaultValue={location?.streetName ? location.streetName : ""}
              error={streetNameError}
              id="streetName"
              kind={streetNameError ? "error" : "default"}
              label="Street Name"
              name="streetName"
              required
            />
          </div>
        </div>
        <div className="flex sm:flex-row flex-col lg:gap-4 gap-2 2xl:w-1/2 w-full 3xl:pr-0 2xl:pr-2 pr-0">
          <TextInput
            defaultValue={location?.suffix ? location.suffix : ""}
            id="suffix"
            label="Suffix"
            name="suffix"
          />
          <TextInput
            defaultValue={location?.floorLevel ? location.floorLevel : ""}
            id="floorLevel"
            label="Floor/Level"
            name="floorLevel"
          />
        </div>
      </div>

      <div className="flex 2xl:flex-row flex-col lg:gap-4 gap-2">
        <div className="flex lg:flex-row flex-col lg:gap-4 gap-2 2xl:w-1/2 w-full">
          <TextInput
            defaultValue={location?.city ? location.city : ""}
            error={cityError}
            id="city"
            kind={cityError ? "error" : "default"}
            label="City"
            name="city"
            required
          />

          {country === Country.Canada && (
            <SelectGrouped
              // error={provinceError}
              // id="province"
              // kind={provinceError ? 'error' : 'default'}
              label="Province/Territory"
              name="province"
              onValueChange={(province) => handleSetProvince(province)}
              options={[
                { label: "Provinces", items: provinces },
                { label: "Territories", items: territories },
              ]}
              // required
              value={province}
            />
          )}
          {country === Country.UnitedStates && (
            <Select
              // error={stateError}
              // id="state"
              // kind={stateError ? 'error' : 'default'}
              label="State"
              name="state"
              onValueChange={(state) => handleSetState(state)}
              options={states}
              // required
              value={state}
            />
          )}
        </div>
        <div className="flex lg:flex-row flex-col lg:gap-4 gap-2 2xl:w-1/2 w-full">
          <Select
            // error={countryError}
            // id="country"
            // kind={countryError ? 'error' : 'default'}
            label="Country"
            name="country"
            onValueChange={(country) => handleSetCountry(country)}
            options={[
              { label: "Canada", value: "CA" },
              { label: "United States", value: "US" },
            ]}
            // required
            value={country}
          />

          {country === Country.Canada && (
            <TextInput
              error={postalCodeError}
              id="postalCode"
              kind={postalCodeError ? "error" : "default"}
              label="Postal Code"
              name="postalCode"
              onChange={handleSetPostalCode}
              required
              value={postalCode}
            />
          )}

          {country === Country.UnitedStates && (
            <TextInput
              error={zipError}
              id="zip"
              kind={zipError ? "error" : "default"}
              label="Zip Code"
              name="zip"
              onChange={handleSetZip}
              required
              value={zip}
            />
          )}
        </div>
      </div>

      <TextArea
        defaultValue={location?.description ? location.description : ""}
        id="description"
        label="Description"
        name="description"
      />
    </form>
  );
}
