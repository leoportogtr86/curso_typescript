import {Request,Response} from "express";
import {MovieModel} from "../models/Movie";
const fields=(req:Request) => ({
  title:req.body.title, rating:req.body.rating, description:req.body.description,
  director:req.body.director, poster:req.body.poster,
  ...(req.body.stars!==undefined?{stars:req.body.stars}:{})
});
const missing=(res:Response)=>res.status(404).json({error:"O filme não existe."});
const internal=(res:Response)=>res.status(500).json({error:"Falha interna"});
export async function createMovie(req:Request,res:Response) {
  try {return res.status(201).json(await MovieModel.create(fields(req)));} catch {return internal(res);}
}
export async function findMovieById(req:Request,res:Response) {
  try {const movie=await MovieModel.findById(req.params.id);return movie?res.status(200).json(movie):missing(res);} catch {return internal(res);}
}
export async function getAllMovies(_req:Request,res:Response) {
  try {return res.status(200).json(await MovieModel.find().limit(100));} catch {return internal(res);}
}
export async function removeMovie(req:Request,res:Response) {
  try {const movie=await MovieModel.findByIdAndDelete(req.params.id);return movie?res.status(201).json({msg:"Filme removido com sucesso!"}):missing(res);} catch {return internal(res);}
}
export async function updateMovie(req:Request,res:Response) {
  try {const movie=await MovieModel.findByIdAndUpdate(req.params.id,{$set:fields(req)},{new:true,runValidators:true});return movie?res.status(200).json(movie):missing(res);} catch {return internal(res);}
}
