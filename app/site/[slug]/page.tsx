"use client";
import React, { useEffect, useState } from 'react';
// 階層を2つ上がって(../../)インポートする
import { supabase } from '../../supabaseClient'; 
import UniversalWebsiteEngine from '../../UniversalWebsiteEngine';

export default function SiteViewer({ params }: { params: { slug: string } }) {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      // URLのID (slug) を使ってSupabaseから検索
      const { data: website, error } = await supabase
        .from('websites')
        .select('content')
        .eq('slug', params.slug)
        .single();

      if (error || !website) {
        console.error("Fetch Error:", error);
        setError(true);
      } else {
        setData(website.content);
      }
      setLoading(false);
    };

    fetchData();
  }, [params.slug]);

  // ローディング画面
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-black text-[#C5A059] font-serif tracking-widest animate-pulse">
      LOADING ARCHITECTURE...
    </div>
  );

  // エラー画面
  if (error) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white font-mono p-4 text-center">
      <h1 className="text-4xl mb-4 text-red-500">404 ERROR</h1>
      <p>ID: {params.slug}</p>
      <p className="text-gray-500 mt-2">指定されたサイトは見つかりませんでした。</p>
    </div>
  );

  // ★ここが本番！保存されたJSONを使ってエンジンを起動
  // 編集機能などは一切排除し、純粋なWebサイトとして表示する
  // readOnly={true} を追加！これで写真は触れなくなる
  return <UniversalWebsiteEngine data={data} readOnly={true} />;
}