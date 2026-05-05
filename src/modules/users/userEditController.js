import { createRepository } from "../../repositories/BaseRepository";

export const userEditController = ({ id }) => {
  const userRepo = createRepository('users');
  const titulo = document.querySelector("h1")

  const usuario = async () => {
    let { name } = await userRepo.getById(id);
    console.log(name);
    titulo.textContent = name;
  }
  usuario()
}