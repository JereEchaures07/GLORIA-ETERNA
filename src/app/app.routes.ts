import { Routes } from '@angular/router';
import { HomeComponent } from './paginas/home/home';
import { ContactoComponent } from './paginas/contactos/contactos';
import { OfertasComponent } from './paginas/ofertas/ofertas';
import { CarritoComponent } from './paginas/carrito/carrito';
import { QuienessomosComponent } from './paginas/quienessomos/quienessomos.';
import { ProductosComponent } from './paginas/productos/productos';
import { FavoritosComponent } from './paginas/favoritos/favoritos';
import { ComprasComponent } from './paginas/compras/compras';
import { Registro } from './paginas/registro/registro';
import { InicioSesionComponent } from './paginas/inicio-sesion/inicio-sesion';
import { NosotrosfundacionComponent } from './paginas/nosotrosfundacion/nosotrosfundacion.component';
import { RegistrofundacionComponent } from './paginas/registrofundacion/registrofundacion.component';
import { TiendaComponent } from './paginas/tienda/tienda';
import { CrudComponent } from './paginas/crud/crud.';
import { AdminGuard } from '../guards/admin.guard';



export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  // FRONTEND
  { path: 'home', component: HomeComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: 'productos', component: ProductosComponent },
  { path: 'carrito', component: CarritoComponent },
  { path: 'quienes somos', component: QuienessomosComponent },
  { path: 'favoritos', component: FavoritosComponent },
  { path: 'ofertas', component: OfertasComponent },

  // Componentes de prueba de fundacion estimulando para incluir //
  { path: 'nosotrosfundacion', component: NosotrosfundacionComponent },
  { path: 'iniciofundacion', component: InicioSesionComponent },
  { path: 'registrofundacion', component: RegistrofundacionComponent },
  
  {
    path: 'admin',
    component: CrudComponent,
    canActivate: [AdminGuard]
  },
  // BACKEND
  { path: 'login', component: InicioSesionComponent },
  { path: 'registro', component: Registro },
  { path: 'compra', component: ComprasComponent },
  { path: 'crud', component: CrudComponent },
  { path: 'tienda', component: TiendaComponent },


  { path: '**', redirectTo: 'home' }
];