// app/api/contact/route.js
import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const { name, email, subject, description } = await request.json();

        // Configure the Nodemailer transporter
        const transporter = nodemailer.createTransport({
            service: 'gmail', // Use your email provider here
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        // Set up email data
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // Sends the form response to your own email
            replyTo: email,             // Allows you to hit "Reply" and email the sender directly
            subject: `Portfolio Contact: ${subject}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${description}`,
            html: `
                <h3>New Contact Form Submission</h3>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Message:</strong><br/>${description.replace(/\n/g, '<br>')}</p>
            `
        };

        // Send the email
        await transporter.sendMail(mailOptions);

        return NextResponse.json({ message: "Email sent successfully!" }, { status: 200 });
    } catch (error) {
        console.error("Nodemailer error:", error);
        return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
    }
}