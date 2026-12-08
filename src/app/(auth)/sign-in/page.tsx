"use client";

import "~/styles/globals.css";

import { Form } from "@base-ui/react/form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import { Button } from "~/app/_components/ui/button/button";
import { Field } from "~/app/_components/ui/field/field";
import { Input } from "~/app/_components/ui/input/input";
import { signIn } from "~/app/auth-client";

export default function SignInPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);

    const res = await signIn.email({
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
    <div className="flex flex-col w-full min-w-0 min-h-0 lg:gap-4 gap-2 mx-auto xl:w-1/2 lg:w-2/3 overflow-auto">
      <h1 className="lg:text-2xl text-xl">Sign In</h1>
      {error && <p className="text-red-500">{error}</p>}
      <Form className="flex flex-col lg:gap-4 gap-2" id="sign-in-form" onSubmit={handleSubmit}>
        <Field error="Email is required" label="Email" required>
          <Input name="email" placeholder="Email" required type="email" />
        </Field>
        <Field error="Password is required" label="Password" required>
          <Input name="password" placeholder="Password" required type="password" />
        </Field>
        <Button form="sign-in-form" label="Sign In" type="submit" />
      </Form>
      <div>
        Want to create an account?{" "}
        <Link className="hover:underline" href="/sign-up">
          Sign Up
        </Link>
      </div>
    </div>
  );
}
