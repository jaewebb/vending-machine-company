import { TRPCError } from "@trpc/server";

import { z } from "zod";

import { createTRPCRouter, protectedProcedure, publicProcedure } from "~/server/api/trpc";

export const LocationSchema = z.object({
  name: z.string().min(1),
  streetNumber: z.string().min(1),
  streetName: z.string().min(1),
  unitSuite: z.string().nullish(),
  floorLevel: z.string().nullish(),
  suffix: z.string().nullish(),
  city: z.string().min(1),
  province: z.string().nullish(),
  state: z.string().nullish(),
  country: z.string(),
  postalCode: z.string().nullish(),
  zip: z.string().nullish(),
  description: z.string().nullish(),
});

export const locationRouter = createTRPCRouter({
  hello: publicProcedure.input(z.object({ text: z.string() })).query(({ input }) => {
    return {
      greeting: `Hello ${input.text}`,
    };
  }),

  create: protectedProcedure.input(LocationSchema).mutation(async ({ ctx, input }) => {
    return ctx.db.orm.public.Location.create({
      name: input.name,
      streetNumber: input.streetNumber,
      streetName: input.streetName,
      unitSuite: input.unitSuite,
      floorLevel: input.floorLevel,
      suffix: input.suffix,
      city: input.city,
      province: input.province,
      state: input.state,
      country: input.country,
      postalCode: input.postalCode,
      zip: input.zip,
      description: input.description,
      createdBy: ctx.session.user.id,
    });
  }),

  update: protectedProcedure
    .input(z.object({ id: z.coerce.number().min(1) }))
    .input(LocationSchema)
    .mutation(async ({ ctx, input }) => {
      const { id } = input;

      return ctx.db.orm.public.Location.where({ id }).update({
        name: input.name,
        streetNumber: input.streetNumber,
        streetName: input.streetName,
        unitSuite: input.unitSuite,
        floorLevel: input.floorLevel,
        suffix: input.suffix,
        city: input.city,
        province: input.province,
        state: input.state,
        country: input.country,
        postalCode: input.postalCode,
        zip: input.zip,
        description: input.description,
      });
    }),

  getAll: protectedProcedure.query(async ({ ctx }) => {
    const location = await ctx.db.orm.public.Location.orderBy((l) => l.name.asc())
      .where({ isDeleted: false, createdBy: ctx.session.user.id })
      .all();

    return location ?? null;
  }),

  getById: protectedProcedure
    .input(z.object({ id: z.coerce.number().min(1) }))
    .query(async ({ ctx, input }) => {
      const location = await ctx.db.orm.public.Location.where({
        id: input.id,
        isDeleted: false,
        createdBy: ctx.session.user.id,
      }).first();

      return location ?? null;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const { id } = input;

      const { count } = await ctx.db.orm.public.VendingMachine.where({
        locationId: id,
        isDeleted: false,
      }).aggregate((agg) => ({
        count: agg.count(),
      }));

      if (count > 0)
        throw new TRPCError({
          code: "CONFLICT",
          message: `Cannot delete this location because it is used by ${count} vending machine${count > 1 ? "s" : ""}.`,
        });

      return ctx.db.orm.public.Location.where({ id }).update({ isDeleted: true });
    }),
});
