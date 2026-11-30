// Dirección corta para TikTok (se escribe a mano mientras el perfil no permita enlaces): tuluma.app/tt abre la página
// de ventas y deja anotada la visita como «tiktok».
import { redirect } from 'next/navigation';

export default function TikTokCorto() {
  redirect('/?f=tiktok');
}
