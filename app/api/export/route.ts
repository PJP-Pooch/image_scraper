
import { NextResponse } from 'next/server';
import { google } from 'googleapis';

export async function POST(req: Request) {
    try {
        const { images, serviceAccountJson, spreadsheetId } = await req.json();

        if (!images || !Array.isArray(images) || images.length === 0) {
            return NextResponse.json({ error: 'No images provided' }, { status: 400 });
        }

        if (!serviceAccountJson) {
            return NextResponse.json({ error: 'Service Account JSON is required' }, { status: 400 });
        }

        let credentials;
        try {
            credentials = typeof serviceAccountJson === 'string' ? JSON.parse(serviceAccountJson) : serviceAccountJson;
        } catch (e) {
            return NextResponse.json({ error: 'Invalid Service Account JSON' }, { status: 400 });
        }

        const auth = new google.auth.GoogleAuth({
            credentials: credentials,
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const sheets = google.sheets({ version: 'v4', auth: await auth.getClient() });

        let finalSpreadsheetId = spreadsheetId;

        if (!finalSpreadsheetId) {
            const createResponse = await sheets.spreadsheets.create({
                requestBody: {
                    properties: {
                        title: `PDP Scraper Results - ${new Date().toISOString()}`,
                    },
                },
            });
            finalSpreadsheetId = createResponse.data.spreadsheetId;
        }

        if (!finalSpreadsheetId) {
            throw new Error('Could not determine spreadsheet ID');
        }

        // Flatten image data: each row is [Source URL, Image URL]
        const rows = [];
        // Header row if creating new sheet, but appending usually just adds after existing content.
        // If we just created it, it's empty. Let's add header if new.
        if (!spreadsheetId) {
            rows.push(['Source URL', 'Image URL']);
        }

        for (const item of images) {
            if (item.images && Array.isArray(item.images)) {
                for (const imgUrl of item.images) {
                    rows.push([item.sourceUrl, imgUrl]);
                }
            }
        }

        await sheets.spreadsheets.values.append({
            spreadsheetId: finalSpreadsheetId,
            range: 'Sheet1!A:B',
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: rows,
            },
        });

        return NextResponse.json({
            success: true,
            spreadsheetId: finalSpreadsheetId,
            url: `https://docs.google.com/spreadsheets/d/${finalSpreadsheetId}`
        });

    } catch (error: any) {
        console.error('Export error:', error);
        return NextResponse.json({ error: error.message || 'Export failed' }, { status: 500 });
    }
}
