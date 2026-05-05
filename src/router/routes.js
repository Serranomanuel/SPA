
import { error404 } from '../modules/errors/error404';
import { home, homeController } from '../modules/home'
import {
  users,
  listUsers,
  userEdit,
  usersController,
  listUsersController,
  userEditController
} from '../modules/users'

export const routes = [
  {
    path: "#",
  },
  {
    path: "#/404",
    view: error404
  },
  {
    path: "#/home",
    view: home,
    init: homeController
  },
  {
    path: "#/users",
    view: users,
    init: usersController
  },
  {
    path: "#/users-lista",
    view: listUsers,
    init: listUsersController
  },
  {
    path: "#/users/edit/:id",
    view: userEdit,
    init: userEditController

    
  }
];