import express from 'express';
import prisma from './db';
import { file_rename } from './validation';
const route = express.Router();
import {
    S3Client,
    PutObjectCommand,
    GetObjectCommand,
    ListObjectsV2Command,
} from "@aws-sdk/client-s3";

if (!process.env.ACCESS_URL) {
    throw console.error("Can,t Access the URL");
}
const endpoints = process.env.ACCESS_URL;

if (!process.env.ACCESS_KEY_ID) {
    throw console.error("Can,t Access the ACCESS_KEY_ID");

}
const key_id = process.env.ACCESS_KEY_ID;
if (!process.env.ACCESS_KEY_SECRET) {
    throw console.error("Can,t Access the ACCESS_KEY_SECRET");

}
const secretAccessKey = process.env.ACCESS_KEY_SECRET;


route.get("/file", async (req, res) => {
    const id = req.query.id as string;
    if (!id) {
        return res.status(403).json({
            success: false,
            message: "Please give the file name"
        })
    }
    try {
        const get_file = await prisma.files.findUnique({ where: { id } });
        if (!get_file) {
            return res.status(402).json({
                success: false,
                message: "Can not find the file"
            })
        }
        return res.status(200).json({
            success: true,
            message: "file fetched successfully",
            file: get_file
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
})

route.post("/add file", async (req, res) => {
    try {
        const s3 = new S3Client({
            region: "auto",
            endpoint: endpoints,
            credentials: {
                accessKeyId: key_id,
                secretAccessKey: secretAccessKey,
            },
        });

        await s3.send(
            new PutObjectCommand({
                Bucket: "my-bucket",
                Key: "myfile.txt",
                Body: "Hello, R2!",
            }),
        );
        res.status(200).json({
            success: true,
            message: "File uploaded successfully"
        })

        const response = await s3.send(
            new GetObjectCommand({
                Bucket: "my-bucket",
                Key: "myfile.txt",
            }),
        );
        const content = await response.Body!.transformToString();
        console.log("Downloaded:", content);

        const list = await s3.send(
            new ListObjectsV2Command({
                Bucket: "my-bucket",
            }),
        );
        console.log(
            "Objects:",
            list.Contents!.map((obj) => obj.Key),
        );
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
})

route.put("/rename", async (req, res) => {
    const main = file_rename.safeParse(req.body);
    if (!main.success) {
        return res.status(403).json({
            success: false,
            message: "Please check the inputs"
        })
    }
    const { id, FileName } = main.data;
    try {
        const get = await prisma.files.update({
            where: { id },
            data: { FileName }
        })
        if (!get) {
            return res.status(403).json({
                success: false,
                message: "Can not update the details"
            })
        }
        return res.status(200).json({
            success: true,
            message: "File name updated successfully"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
})

route.delete("/delete-file", async (req, res) => {
    const main = file_rename.safeParse(req.body);
    if (!main.success) {
        return res.status(403).json({
            success: false,
            message: "Please check the inputs"
        })
    }
    const { id } = main.data;
    try {
        const get = await prisma.files.delete({
            where: { id },
        })
        if (!get) {
            return res.status(403).json({
                success: false,
                message: "Can not update the details"
            })
        }
        return res.status(200).json({
            success: true,
            message: "File name updated successfully"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
})