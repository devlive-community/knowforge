import { ButtonLink } from '@/components/ui'
import { useTranslation } from '@/lib/i18n'

// 404 页渲染在站点 Layout（页头 + 页脚）内：用固定上下留白居中，不能用 min-h-screen，否则内容会被挤到首屏下方。
export default function NotFound() {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col items-center justify-center px-4 py-24 text-center md:py-32" data-testid="not-found-page">
      <h1 className="text-6xl font-bold tracking-tight text-slate-300">404</h1>
      <p className="mt-4 text-sm text-slate-500">{t('error.notfound.message')}</p>
      <ButtonLink href="/" className="mt-6">
        {t('error.notfound.backHome')}
      </ButtonLink>
    </div>
  )
}
