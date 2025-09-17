import type { VercelRequest, VercelResponse } from '@vercel/node';
import serverless from 'serverless-http';
import expressApp from '../backend/server';


const handler = serverless(expressApp as any);


export default async function (req: VercelRequest, res: VercelResponse) {
return handler(req as any, res as any);
}