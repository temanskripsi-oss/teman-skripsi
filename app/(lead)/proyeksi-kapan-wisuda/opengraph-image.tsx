import { OG_SIZE, OG_TYPE, ogImage } from '@/components/lead/ogImage'

export const alt = 'Kapan Kamu Wisuda?'
export const size = OG_SIZE
export const contentType = OG_TYPE

export default function Image() {
  return ogImage('Kapan Kamu Wisuda?', 'Cek perkiraan sidang dan wisudamu, 1 menit')
}
