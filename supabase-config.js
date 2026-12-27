// Konfigurasi Koneksi Supabase (Ronanda & Niken)
const SUPABASE_URL = 'https://ajsqvqoasttdcboqkvvy.supabase.co';
const SUPABASE_KEY = 'sb_publishable_fs3hCGKodG_qCPtrlOVZ6A_QyfKg--M';

function getSbClient() {
  if (!window._sbClientInstance) {
    window._sbClientInstance = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  }
  return window._sbClientInstance;
}

// Ambil data undangan terbaru dari Supabase
async function loadInvitationFromCloud() {
  try {
    const sbClient = getSbClient();
    const { data, error } = await sbClient
      .from('invitation_data')
      .select('data')
      .eq('id', 1)
      .maybeSingle();
    if (error) throw error;
    return data ? data.data : null;
  } catch (err) {
    console.error('Gagal memuat dari Supabase:', err);
    return null;
  }
}

// Simpan data undangan ke Supabase (dipakai di admin.html)
async function saveInvitationToCloud(payload) {
  const sbClient = getSbClient();
  const { error } = await sbClient
    .from('invitation_data')
    .upsert({ id: 1, data: payload, updated_at: new Date().toISOString() });
  if (error) throw error;
  return true;
}

// Upload foto / musik ke Supabase Storage bucket "undangan-assets"
async function uploadAssetToCloud(file, prefix = 'file') {
  const sbClient = getSbClient();
  const ext = file.name.split('.').pop();
  const fileName = `${prefix}-${Date.now()}.${ext}`;

  const { error } = await sbClient.storage
    .from('undangan-assets')
    .upload(fileName, file, { upsert: true });
  if (error) throw error;

  const { data } = sbClient.storage
    .from('undangan-assets')
    .getPublicUrl(fileName);
  return data.publicUrl;
}
