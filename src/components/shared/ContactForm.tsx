"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabaseClient";

const formSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, introduce un email válido." }),
  message: z.string().min(10, { message: "El mensaje debe tener al menos 10 caracteres." }),
});

type ContactFormValues = z.infer<typeof formSchema>;

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
  });
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);
  const [statusError, setStatusError] = React.useState<string | null>(null);

  const onSubmit = async (values: ContactFormValues) => {
    setStatusMessage(null);
    setStatusError(null);

    const { error } = await supabase.from("leads").insert({
      full_name: values.name,
      email: values.email,
      message: values.message,
    });

    if (error) {
      setStatusError(error.message);
      return;
    }

    setStatusMessage("Mensaje enviado. ¡Gracias por contactarnos!");
    reset();
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="neon-surface neon-surface-cyan mx-auto max-w-lg space-y-6 p-6"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
          Nombre completo
        </label>
        <Input
          id="name"
          type="text"
          {...register("name")}
          className="neon-focus border-primary/30 bg-background/70 text-foreground"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
          Correo electrónico
        </label>
        <Input
          id="email"
          type="email"
          {...register("email")}
          className="neon-focus border-primary/30 bg-background/70 text-foreground"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
          Tu mensaje
        </label>
        <Textarea
          id="message"
          rows={5}
          {...register("message")}
          className="neon-focus border-primary/30 bg-background/70 text-foreground"
        />
        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-accent text-background shadow-neon-green hover:bg-accent/90 transition-all duration-300"
      >
        {isSubmitting ? "Enviando..." : "Enviar mensaje"}
      </Button>

      {statusMessage && <p className="text-sm text-accent">{statusMessage}</p>}
      {statusError && <p className="text-sm text-red-500">{statusError}</p>}
    </motion.form>
  );
};

export { ContactForm };
