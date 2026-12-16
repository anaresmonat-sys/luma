// Dirección corta para invitar a personas conocidas por mensaje: tuluma.app/hola abre la página de ventas y deja anotada
// la visita como «amigas».
import { redirect } from 'next/navigation';

export default function InvitacionCorta() {
  redirect('/?f=amigas');
}
