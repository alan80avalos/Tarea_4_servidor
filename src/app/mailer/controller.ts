import { Request, Response } from "express";
import { mailer } from "./model";
import { Options } from "nodemailer/lib/mailer";

interface emailSanta {
    correoSanta: string;
    carta: string;
}

function buildEmailContent(carta: string): string {
    //Convertir cada linea de la carta en un parrafo HTML
    const cartaHtml = carta
        .split('\n')
        .map(line => `<p>${line}</p>`)
        .join('');

    return `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8" />
        <title>Carta para Santa</title>
        <style>
        body {
            font-family: Arial, sans-serif;
            background: #f5f5f5;
            padding: 20px;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: #ffffff;
            border-radius: 10px;
            padding: 20px;
            border: 1px solid #ddd;
        }
        h1 {
            color: #c0392b;
        }
        </style>
    </head>
    <body>
        <div class="container">
        <h1>Estimado Santa...</h1>
        ${cartaHtml}
        </div>
    </body>
    </html>
    `;
}

export const verFormulario = (req: Request, res: Response) => {
    res.send(`
        <h1>Querido Santa...</h1>
        <form action="/enviar" method="POST">
        <label for="correoSanta">Correo de Santa:</label><br />
        <input type="email" id="correoSanta" name="correoSanta" required /><br /><br />

        <label for="carta">Carta:</label><br />
        <textarea id="carta" name="carta" rows="8" cols="40" required></textarea><br /><br />

        <button type="submit">Enviar carta</button>
        </form>
    `);
};

export function sendEmail(req: Request, res: Response) {
    try {
        const { correoSanta, carta } = req.body as emailSanta;

         if (!correoSanta || !carta) {
            return res.status(400).send('Faltan datos: correo de santa o carta.');
        }
        const html = buildEmailContent(carta);

        const mailOptions:Options = {
            from: (process.env.EMAIL_USER as string),
            to: correoSanta,
            subject: 'Carta para Santa',
            html
            //atachments: [] para adjuntar archivos
        }
        mailer.sendMail(mailOptions);

        res.send('Correo enviado correctamente');
    } catch (error) {
        res.send('Falto especificar la cuenta de destino. Ejemplo')
        res.status(400).json('Error al enviar el correo');
    }
};