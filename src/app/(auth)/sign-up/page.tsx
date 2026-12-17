"use client";

import "~/styles/globals.css";

import { Form } from "@base-ui/react/form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import { Button } from "~/app/_components/ui/button/button";
import { Field } from "~/app/_components/ui/field/field";
import { Input } from "~/app/_components/ui/input/input";
import { signUp } from "~/app/auth-client";

import { MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH } from "~/app/constants/constants";

export default function SignUpPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);

    const res = await signUp.email({
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    });

    if (res.error) {
      setError(res.error.message || "Something went wrong.");
    } else {
      router.push("/");
    }
  }

  return (
    <div className="flex flex-col w-full min-w-0 min-h-0lg:gap-4 gap-2 mx-auto xl:w-1/2 lg:w-2/3 overflow-auto">
      <h1 className="lg:text-2xl text-xl">Sign Up</h1>
      <p>
        Feel free to make up an email if you don't want to share your real one, it won't need to be
        verified.
      </p>
      <p>Please do not use a password you use somewhere else, this is a portfolio project.</p>
      {error && <p className="text-red-500">{error}</p>}
      <Form className="flex flex-col lg:gap-4 gap-2" onSubmit={handleSubmit}>
        <Field error="Name is required" label="Full Name" required>
          <Input name="name" placeholder="First Last" required />
        </Field>
        <Field error="Email is required" label="Email" required>
          <Input name="email" placeholder="Email" required type="email" />
        </Field>
        <Field
          error="Password is required"
          label="Password"
          required
          validate={(value) => {
            if (typeof value === "string" && value.length < MIN_PASSWORD_LENGTH) {
              return `Password is too short (min ${MIN_PASSWORD_LENGTH} characters).`;
            }
            if (typeof value === "string" && value.length > MAX_PASSWORD_LENGTH) {
              return `Password is too long (max ${MAX_PASSWORD_LENGTH} characters).`;
            }
          }}
          validationMode="onChange"
        >
          <Input minLength={8} name="password" placeholder="Password" required type="password" />
        </Field>
        <Button label="Create Account" type="submit" />
      </Form>
      <div>
        Already have an account?{" "}
        <Link className="hover:underline" href="/sign-in">
          Sign in
        </Link>
      </div>
    </div>
  );
}
