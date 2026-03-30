import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: () => import('@/components/layout/DefaultLayout.vue'),
      children: [
        {
          path: '',
          name: 'Home',
          component: () => import('@/views/home/IndexView.vue'),
          meta: { title: 'トップページ' },
        },
        {
          path: 'company',
          name: 'Company',
          component: () => import('@/views/company/IndexView.vue'),
          meta: { title: '会社概要' },
        },
        {
          path: 'products',
          name: 'ProductCategories',
          component: () => import('@/views/products/CategoryListView.vue'),
          meta: { title: '取扱品目' },
        },
        {
          path: 'products/category/:id',
          name: 'CategoryDetail',
          component: () => import('@/views/products/CategoryDetailView.vue'),
          meta: { title: '取扱品目詳細' },
        },
        {
          path: 'products/:id(\\d+)',
          name: 'ProductDetail',
          component: () => import('@/views/products/ProductDetailView.vue'),
          meta: { title: '商品詳細' },
        },
        {
          path: 'onsale',
          name: 'OnSale',
          component: () => import('@/views/onsale/IndexView.vue'),
          meta: { title: '場内販売' },
        },
        {
          path: 'recruitment',
          name: 'Recruitment',
          component: () => import('@/views/recruitment/IndexView.vue'),
          meta: { title: '採用情報' },
        },
        {
          path: 'recruitment/:id',
          name: 'RecruitmentDetail',
          component: () => import('@/views/recruitment/DetailView.vue'),
          meta: { title: '採用情報詳細' },
        },
        {
          path: 'contact',
          name: 'Contact',
          component: () => import('@/views/contact/IndexView.vue'),
          meta: { title: 'お問い合わせ' },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/NotFound.vue'),
      meta: { title: 'ページが見つかりません' },
    },
  ],
})

router.afterEach((to) => {
  const baseTitle = '金城産業'
  const pageTitle = to.meta?.title as string | undefined
  document.title = pageTitle ? `${pageTitle} | ${baseTitle}` : baseTitle
})

export default router
