DROP POLICY IF EXISTS "Anyone can submit a pending video" ON public.videos;
DROP POLICY IF EXISTS "Anyone can see approved videos" ON public.videos;
DROP POLICY IF EXISTS "Anyone can upload a video file" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can read approved video files" ON storage.objects;
REVOKE EXECUTE ON FUNCTION public.toggle_video_like(uuid, text) FROM anon, authenticated, public;
COMMENT ON TABLE public.videos IS 'DEPRECATED: video submissions feature removed from the site';
COMMENT ON TABLE public.video_likes IS 'DEPRECATED: video submissions feature removed from the site';