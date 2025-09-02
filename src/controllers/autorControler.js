import { autor } from "../models/Autor.js";

class AutorController {
  static async listarAutores (req,res){
    try{
        const listaLivros = await autor.find({})
        res.status(200).json(listaLivros);
    } catch(erro){
        res.status(500).json({message: `${erro.message} - falha na requisição`})
    }
  }
    static async listarAutorPorId (req,res){
      try{
         const id = req.params.id
         const livroEncontrado = await autor.findById(id)
         res.status(200).json(livroEncontrado)
      } catch (erro){
        res.status(500).json({message: `${erro,message} - falha na requisição do livro`})
      }
    }
  
  static async cadastrarAutor(req, res){
    try{
        const novoLivro = await autor.create(req.body)
        res.status(201).json({message:'criado com sucesso!', livro: novoLivro}) 
    }catch(erro){
        res.status(500).json({message:`${erro.message} - FALHA AO CADASTRAR LIVRO!`})
    }
  }
    static async atualizarAutor (req,res){
      try{
         const id = req.params.id
          await autor.findByIdAndUpdate(id, req.body)
         res.status(200).json({message: 'Livro atualizado !'})
      } catch (erro){
        res.status(500).json({message: `${erro.message} - falha na atualização`})
      }
    }
    static async deletarAutor(req,res){
      try{ 
        const id = req.params.id
        await autor.findByIdAndDelete(id)
        res.status(200).json({message:'livro deletado com sucesso'})
      }catch (erro){
        res.status(500).json({message: `${erro.message} - falha na deleção do livro`})
      }
    }
}


export default AutorController;