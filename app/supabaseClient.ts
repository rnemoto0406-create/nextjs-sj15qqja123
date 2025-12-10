import { createClient } from '@supabase/supabase-js';

// あなたのプロジェクトのURLとキーを直接書きます
const supabaseUrl = 'https://sljjzvroqrrwixoraowx.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNsamp6dnJvcXJyd2l4b3Jhb3d4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyOTAxMDEsImV4cCI6MjA4MDg2NjEwMX0.zqCHuUz-wcKtqPyCQcUi6sSIx09RPTeCK8tvEFyeN-4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);