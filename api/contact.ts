/**
 * Vercel Serverless API Route
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

// Configure nodemailer with Gmail
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');
  
  // Handle OPTIONS request (CORS preflight)
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, subject, message } = req.body;

  // Validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ 
      success: false,
      error: 'All fields are required' 
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      success: false,
      error: 'Invalid email address' 
    });
  }

  try {
    // Check if environment variables are set
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error('Email credentials not configured');
      return res.status(500).json({ 
        success: false, 
        error: 'Email service not configured',
        details: 'Environment variables missing'
      });
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: `"Mohamed Faisal Portfolio" <${process.env.EMAIL_USER}>`,
      to: 'engmohamedfaisal06@gmail.com',
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      text: `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
      `,
      html: `
<div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px;">
  <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">New Contact Form Submission</h2>
  <div style="margin-top: 20px;">
    <p><strong style="color: #374151;">Name:</strong> ${name}</p>
    <p><strong style="color: #374151;">Email:</strong> <a href="mailto:${email}" style="color: #2563eb;">${email}</a></p>
    <p><strong style="color: #374151;">Subject:</strong> ${subject}</p>
  </div>
  <div style="margin-top: 30px; padding: 15px; background-color: #f9fafb; border-radius: 6px;">
    <h4 style="color: #374151; margin-top: 0;">Message:</h4>
    <p style="color: #4b5563; line-height: 1.6; white-space: pre-line;">${message}</p>
  </div>
  <div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
    <p>This message was sent from the portfolio contact form.</p>
    <p style="margin-top: 10px;">Timestamp: ${new Date().toLocaleString()}</p>
  </div>
</div>
      `
    };

    await transporter.sendMail(mailOptions);
    
    console.log(`Email sent successfully from ${email}`);
    
    return res.status(200).json({ 
      success: true, 
      message: 'Email sent successfully' 
    });
    
  } catch (error: any) {
    console.error('Email error:', error);
    
    // More specific error messages
    let errorMessage = 'Failed to send message';
    if (error.code === 'EAUTH') {
      errorMessage = 'Email authentication failed. Check email credentials.';
    } else if (error.code === 'ECONNECTION') {
      errorMessage = 'Connection to email server failed.';
    }
    
    return res.status(500).json({ 
      success: false, 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}