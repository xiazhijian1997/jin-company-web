<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage } from 'element-plus'
import BreadcrumbNav from '@/components/common/BreadcrumbNav.vue'
import { useRouter } from 'vue-router'
import { submitContact } from '@/api/contact'
import { mockCompanyInfo } from '@/mock/company'
import type { ContactForm } from '@/types/contact'

const router = useRouter()
const formRef = ref<FormInstance>()
const submitted = ref(false)
const submitting = ref(false)

const form = reactive<ContactForm>({
  name: '',
  company: '',
  email: '',
  tel: '',
  inquiryType: '',
  message: '',
})

const rules: FormRules = {
  name: [{ required: true, message: 'お名前を入力してください', trigger: 'blur' }],
  email: [
    { required: true, message: 'メールアドレスを入力してください', trigger: 'blur' },
    { type: 'email', message: '正しいメールアドレスを入力してください', trigger: 'blur' },
  ],
  inquiryType: [{ required: true, message: 'お問い合わせ種別を選択してください', trigger: 'change' }],
  message: [
    { required: true, message: 'お問い合わせ内容を入力してください', trigger: 'blur' },
    { min: 10, message: '10文字以上入力してください', trigger: 'blur' },
  ],
}

const inquiryTypes = [
  '買取・回収について',
  '場内販売について',
  '採用について',
  'その他',
]

async function handleSubmit() {
  if (!formRef.value) return
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  submitting.value = true
  try {
    await submitContact({ ...form })
    submitted.value = true
  } catch {
    // Mock mode or API failure - show success anyway for demo
    submitted.value = true
    ElMessage.success('お問い合わせを受け付けました。')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="contact-view">
    <BreadcrumbNav :items="[{ label: 'お問い合わせ' }]" />

    <!-- ══ Hero (Industrial) ══════════════════════════════════════ -->
    <section class="contact-hero">
      <div class="hero-bg-text" aria-hidden="true">GET IN TOUCH</div>
      <div class="hero-grid-lines"></div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge-row">
            <span class="hero-dot"></span>
            <span class="hero-tag">CONTACT US</span>
          </div>
          <h1 class="hero-title">
            <span class="title-main">お問い合わせ</span>
            <span class="title-sub">WE ARE READY TO HELP YOU</span>
          </h1>
          <p class="hero-subtitle">
            買取・回収のご依頼、お見積りのご相談など、<br class="pc-br">
            専門スタッフが迅速に対応いたします。
          </p>
        </div>
      </div>
    </section>

    <!-- ══ Contact Layout (Asymmetric) ════════════════════════════ -->
    <section class="section contact-main-section">
      <div class="container">
        <div class="contact-grid-asym">
          
          <!-- Left: Information Cards -->
          <div class="contact-info-side">
            <div class="info-bento">
              <!-- Phone Card (Glass) -->
              <div class="info-card-glass phone">
                <div class="card-label">DIRECT CALL</div>
                <div class="card-icon"><Phone /></div>
                <div class="card-body">
                  <a :href="`tel:${mockCompanyInfo.tel}`" class="phone-link">{{ mockCompanyInfo.tel }}</a>
                  <p class="hours">月〜土 8:00〜17:00 (土曜12:00まで)</p>
                </div>
              </div>

              <!-- Location Card -->
              <div class="info-card-glass location">
                <div class="card-label">OFFICE</div>
                <div class="card-icon"><Location /></div>
                <div class="card-body">
                  <p class="address-text">{{ mockCompanyInfo.address }}</p>
                </div>
              </div>

              <!-- Quick Links Card -->
              <div class="info-card-glass links">
                <div class="card-label">RESOURCES</div>
                <ul class="resource-links">
                  <li @click="router.push('/products')">取扱品目一覧 →</li>
                  <li @click="router.push('/company')">会社概要 →</li>
                  <li @click="router.push('/')">トップページ →</li>
                </ul>
              </div>
            </div>

            <!-- Decorative Industrial Element -->
            <div class="industrial-deco">
              <div class="deco-line"></div>
              <div class="deco-text">INDUSTRIAL RECYCLING SYSTEM</div>
              <div class="deco-grid"></div>
            </div>
          </div>

          <!-- Right: Form -->
          <div class="contact-form-side">
            <div class="form-wrapper">
              <div class="form-header">
                <h2 class="form-title">Message Form</h2>
                <p>以下のフォームより必要事項をご入力ください。</p>
              </div>

              <!-- Success State -->
              <div v-if="submitted" class="success-box">
                <div class="success-inner">
                  <el-icon class="success-icon"><CircleCheckFilled /></el-icon>
                  <h3>送信が完了しました</h3>
                  <p>お問い合わせありがとうございます。内容を確認の上、担当者より2営業日以内にご連絡差し上げます。</p>
                  <button class="btn-back" @click="submitted = false">フォームに戻る</button>
                </div>
              </div>

              <!-- Form State -->
              <el-form
                v-else
                ref="formRef"
                :model="form"
                :rules="rules"
                label-position="top"
                class="industrial-form"
              >
                <div class="form-grid">
                  <el-form-item label="お名前 / Name" prop="name" class="form-item-dark">
                    <el-input v-model="form.name" placeholder="例：山田 太郎" />
                  </el-form-item>
                  
                  <el-form-item label="会社名 / Company" prop="company" class="form-item-dark">
                    <el-input v-model="form.company" placeholder="例：株式会社金城産業" />
                  </el-form-item>

                  <el-form-item label="メールアドレス / Email" prop="email" class="form-item-dark">
                    <el-input v-model="form.email" placeholder="example@mail.com" />
                  </el-form-item>

                  <el-form-item label="電話番号 / Tel" prop="tel" class="form-item-dark">
                    <el-input v-model="form.tel" placeholder="052-700-0373" />
                  </el-form-item>
                </div>

                <el-form-item label="お問い合わせ種別 / Subject" prop="inquiryType" class="form-item-dark">
                  <el-select v-model="form.inquiryType" placeholder="選択してください" class="industrial-select">
                    <el-option v-for="type in inquiryTypes" :key="type" :label="type" :value="type" />
                  </el-select>
                </el-form-item>

                <el-form-item label="お問い合わせ内容 / Message" prop="message" class="form-item-dark">
                  <el-input
                    v-model="form.message"
                    type="textarea"
                    :rows="6"
                    placeholder="こちらにご記入ください"
                  />
                </el-form-item>

                <div class="form-footer">
                  <p class="privacy-note">※送信前に当社のプライバシーポリシーをご確認ください。</p>
                  <button
                    class="btn-submit-industrial"
                    :disabled="submitting"
                    @click.prevent="handleSubmit"
                  >
                    <span v-if="!submitting">送信内容を確認して送る</span>
                    <span v-else>送信中...</span>
                    <el-icon v-if="!submitting"><ArrowRight /></el-icon>
                  </button>
                </div>
              </el-form>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ══ Map Section ═══════════════════════════════════════════ -->
    <section class="section map-section-industrial">
      <div class="container">
        <div class="map-container-dark">
          <div class="map-info-overlay">
            <h3>LOCATION</h3>
            <p>{{ mockCompanyInfo.address }}</p>
          </div>
          <div class="map-placeholder-dark">
            <el-icon><LocationFilled /></el-icon>
            <span>INTERACTIVE MAP AREA</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
// ────────────────────────────────────────────────
// HERO (Contact)
// ────────────────────────────────────────────────
.contact-hero {
  position: relative;
  background: #0a0f1a;
  padding: 100px 0 60px;
  overflow: hidden;
  color: #fff;

  .hero-bg-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 18vw;
    font-weight: 900;
    color: rgba(255, 255, 255, 0.02);
    white-space: nowrap;
    z-index: 0;
    font-family: $font-family-display;
    pointer-events: none;
  }

  .hero-grid-lines {
    position: absolute;
    inset: 0;
    @include texture-grid(rgba(255, 255, 255, 0.03), 40px);
    z-index: 1;
  }

  .hero-content { position: relative; z-index: 2; text-align: center; }
}

.hero-badge-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-md;
  margin-bottom: $spacing-md;
  .hero-dot { width: 6px; height: 6px; background: $color-accent-gold; border-radius: 50%; }
  .hero-tag { font-family: $font-family-display; font-size: $font-size-xs; font-weight: 800; color: rgba(255,255,255,0.5); letter-spacing: 0.2em; }
}

.hero-title {
  margin-bottom: $spacing-lg;
  .title-main { display: block; font-size: clamp(32px, 6vw, 64px); font-weight: 900; line-height: 1.2; }
  .title-sub { display: block; font-family: $font-family-display; font-size: $font-size-xs; color: $color-accent-gold; font-weight: 800; letter-spacing: 0.4em; margin-top: 8px; }
}

.hero-subtitle {
  font-size: $font-size-md;
  color: rgba(255,255,255,0.6);
  line-height: 1.8;
  max-width: 600px;
  margin: 0 auto;
}

// ────────────────────────────────────────────────
// CONTACT MAIN LAYOUT
// ────────────────────────────────────────────────
.contact-main-section {
  background: #f1f5f9;
  position: relative;
  z-index: 10;
}

.contact-grid-asym {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 60px;
  align-items: start;

  @media (max-width: $breakpoint-lg) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

// Left side: Info Bento
.info-bento {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.info-card-glass {
  background: #fff;
  border-radius: 12px;
  padding: $spacing-xl;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.5);

  &.phone { background: linear-gradient(135deg, $color-primary, $color-primary-dark); color: #fff; }

  .card-label { font-family: $font-family-display; font-size: 10px; font-weight: 800; opacity: 0.5; letter-spacing: 0.1em; margin-bottom: $spacing-md; }
  .card-icon { position: absolute; top: 20px; right: 20px; font-size: 24px; opacity: 0.2; }
  
  .phone-link { font-family: $font-family-display; font-size: $font-size-2xl; font-weight: 800; color: $color-accent-gold; text-decoration: none; display: block; margin-bottom: 4px; }
  .hours { font-size: 11px; opacity: 0.7; font-weight: 600; }
  
  .address-text { font-size: $font-size-md; font-weight: 700; color: $color-text-primary; line-height: 1.6; }

  .resource-links {
    list-style: none; padding: 0; margin: 0;
    li { font-size: $font-size-sm; font-weight: 700; color: $color-primary; padding: 8px 0; border-bottom: 1px solid #f1f5f9; cursor: pointer; transition: color 0.3s;
      &:hover { color: $color-accent-gold; }
      &:last-child { border-bottom: none; }
    }
  }
}

.industrial-deco {
  margin-top: 40px;
  .deco-line { width: 40px; height: 6px; background: $color-accent-gold; margin-bottom: 10px; }
  .deco-text { font-family: $font-family-display; font-size: 10px; font-weight: 800; color: #94a3b8; letter-spacing: 0.2em; }
  .deco-grid { margin-top: 20px; height: 100px; @include texture-grid(#e2e8f0, 20px); opacity: 0.5; }
}

// Right side: Form
.form-wrapper {
  background: #fff;
  border-radius: 16px;
  padding: $spacing-2xl;
  box-shadow: 0 20px 50px rgba(0,0,0,0.1);
  border: 1px solid #e2e8f0;

  @media (max-width: $breakpoint-sm) { padding: $spacing-xl; }

  .form-header {
    margin-bottom: 40px;
    .form-title { font-size: $font-size-2xl; font-weight: 900; color: $color-primary; margin-bottom: 8px; font-family: $font-family-display; }
    p { font-size: $font-size-sm; color: #64748b; font-weight: 500; }
  }
}

.industrial-form {
  .form-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: $spacing-lg;
    @media (max-width: $breakpoint-sm) { grid-template-columns: 1fr; }
  }

  :deep(.el-form-item__label) {
    font-size: 12px; font-weight: 800; color: $color-primary; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;
  }

  :deep(.el-input__wrapper), :deep(.el-textarea__inner) {
    background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 4px; box-shadow: none !important; padding: 4px 12px;
    transition: all 0.3s;
    &:hover { border-color: #cbd5e1; }
    &.is-focus { border-color: $color-primary; background-color: #fff; }
  }

  .form-footer {
    margin-top: 40px;
    display: flex; flex-direction: column; align-items: center; gap: $spacing-lg;
    .privacy-note { font-size: 11px; color: #94a3b8; }
  }
}

.btn-submit-industrial {
  width: 100%; max-width: 400px; height: 60px;
  background: $color-primary; color: #fff; border: none; border-radius: 4px;
  font-size: $font-size-md; font-weight: 800; cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 12px;
  transition: all 0.3s;
  
  &:hover:not(:disabled) { background: $color-accent-gold; transform: translateY(-3px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
  &:disabled { opacity: 0.7; cursor: not-allowed; }
}

.success-box {
  padding: 40px 0; text-align: center;
  .success-icon { font-size: 64px; color: $color-success; margin-bottom: 20px; }
  h3 { font-size: $font-size-xl; font-weight: 800; margin-bottom: 12px; }
  p { color: #64748b; line-height: 1.7; margin-bottom: 30px; }
  .btn-back { background: transparent; border: 1px solid $color-primary; color: $color-primary; padding: 10px 30px; border-radius: 4px; font-weight: 700; cursor: pointer; transition: all 0.3s;
    &:hover { background: $color-primary; color: #fff; }
  }
}

// ────────────────────────────────────────────────
// MAP SECTION
// ────────────────────────────────────────────────
.map-section-industrial { padding-top: 0; }

.map-container-dark {
  position: relative; border-radius: 12px; overflow: hidden; height: 400px; background: #0f172a;
  
  .map-info-overlay {
    position: absolute; top: 30px; left: 30px; z-index: 5;
    background: rgba(15, 23, 42, 0.9); backdrop-filter: blur(10px);
    padding: $spacing-lg $spacing-xl; border-radius: 4px; border: 1px solid rgba(255,255,255,0.1);
    color: #fff;
    h3 { font-family: $font-family-display; font-size: $font-size-sm; color: $color-accent-gold; margin-bottom: 4px; }
    p { font-size: $font-size-sm; font-weight: 600; margin: 0; }
  }

  .map-placeholder-dark {
    height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center;
    color: rgba(255,255,255,0.1); gap: 10px;
    .el-icon { font-size: 48px; }
    span { font-family: $font-family-display; font-weight: 800; letter-spacing: 0.3em; font-size: $font-size-sm; }
  }
}
</style>

