import { nullToEmptyString } from "@/helpers";
import { z } from "astro/zod";
import { defineAction } from "astro:actions";

export const contact = {
    sendEmail: defineAction({
        accept: 'form',
        input: z.object({
            name: z.preprocess(
                nullToEmptyString,
                z.string().min(1, {message: 'El nombre no puede ir vacio'})
            ),
            email: z.preprocess(
                nullToEmptyString,
                z.string().min(1, {message: 'El email no puede ir vacio'})
                .email({message: 'Email no valido'})
            ),
            subject: z.preprocess(
                nullToEmptyString,
                z.string().min(1, {message: 'El Asunto no puede ir vacio'})
            ),
            message: z.preprocess(
                nullToEmptyString,
                z.string().min(30, {message: 'El Mensaje no puede ir vacio o es muy corto'})
            ),
        }),
        handler: async (input) => {
            // console.log(input)
            const url = `${import.meta.env.HOME_URL}/wp-json/contact-form-7/v1/contact-forms/137/feedback`

            const formData = new FormData()
            formData.append('your-name', input.name)
            formData.append('your-email', input.email)
            formData.append('your-subject', input.subject)
            formData.append('your-message', input.message)
            formData.append('_wpcf7_unit_tag', 'wpcf7-123')

            const res = await fetch(url, {
                method: 'POST',
                body: formData
            })

            await res.json()
            // console.log(json);
            return {
                error: false,
                message: 'Tu mensaje se envio correctamante'
            }

            
        }
    })
}