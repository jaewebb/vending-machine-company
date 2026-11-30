import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";

const VendingMachineSchema = z.object({
  name: z.string().min(1),
  manufacturer: z.string().optional(),
  model: z.string().optional(),
  serialNumber: z.string().optional(),
  hasTapReader: z.boolean().optional(),
  acceptsCash: z.boolean().optional(),
  installationDate: z.date().optional(),
  lastServicedAt: z.date().optional(),
  notes: z.string().optional(),
  statusId: z.coerce.number().min(1),
  locationId: z.coerce.number().min(1),
  typeId: z.coerce.number().min(1),
  ownershipId: z.coerce.number().min(1),
});

export const vendingMachineRouter = createTRPCRouter({
  create: protectedProcedure.input(VendingMachineSchema).mutation(async ({ ctx, input }) => {
    return ctx.db.orm.public.VendingMachine.create({
      name: input.name,
      manufacturer: input.manufacturer,
      model: input.model,
      serialNumber: input.serialNumber,
      hasTapReader: input.hasTapReader,
      acceptsCash: input.acceptsCash,
      installationDate: input.installationDate,
      lastServicedAt: input.lastServicedAt,
      notes: input.notes,
      statusId: input.statusId,
      locationId: input.locationId,
      typeId: input.typeId,
      ownershipId: input.ownershipId,
      createdBy: ctx.session.user.id,
    });
  }),

  update: protectedProcedure
    .input(z.object({ id: z.coerce.number().min(1) }))
    .input(VendingMachineSchema)
    .mutation(async ({ ctx, input }) => {
      const { id } = input;

      return ctx.db.orm.public.VendingMachine.where({ id }).update({
        name: input.name,
        manufacturer: input.manufacturer,
        model: input.model,
        serialNumber: input.serialNumber,
        hasTapReader: input.hasTapReader,
        acceptsCash: input.acceptsCash,
        installationDate: input.installationDate,
        lastServicedAt: input.lastServicedAt,
        notes: input.notes,
        statusId: input.statusId,
        locationId: input.locationId,
        typeId: input.typeId,
        ownershipId: input.ownershipId,
      });
    }),

  getAll: protectedProcedure.query(async ({ ctx }) => {
    const vendingMachine = await ctx.db.orm.public.VendingMachine.orderBy((l) => l.name.asc())
      .where({
        isDeleted: false,
        createdBy: ctx.session.user.id,
      })
      .all();

    return vendingMachine ?? null;
  }),

  getById: protectedProcedure
    .input(z.object({ id: z.coerce.number().min(1) }))
    .query(async ({ ctx, input }) => {
      const vendingMachine = await ctx.db.orm.public.VendingMachine.where({
        id: input.id,
        isDeleted: false,
        createdBy: ctx.session.user.id,
      }).first();

      return vendingMachine ?? null;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.orm.public.VendingMachine.where({ id: input.id }).update({ isDeleted: true });
    }),
});
