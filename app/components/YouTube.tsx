'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Video {
  title: string;
  link: string;
  pubDate: string;
}

export const YouTube = () => {
  const CHANNEL_ID = 'UC_S7S1AedqcIV7bcEvXcqRA';
  const RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch(
          `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_URL)}`
        );
        const data = await response.json();

        if (data.items) {
          setVideos(data.items.slice(0, 4));
        }
      } catch (error) {
        console.error('Error fetching YouTube videos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [RSS_URL]);

  const getVideoId = (link: string) => {
    const match = link.match(/v=([^&]+)/);
    return match ? match[1] : null;
  };

  return (
    <section className="mx-auto w-full text-white">
    <motion.h2
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="mb-7 text-left text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:mb-9 lg:text-4xl"
>
        Latest YouTube <span className="text-primary">Videos</span>
      </motion.h2>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-primary" />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8"
        >
          {videos.map((video, index) => {
            const videoId = getVideoId(video.link);

            return (
              <motion.div
                key={videoId || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-[#1a1a1a] p-3 shadow-xl transition-all duration-500 hover:border-primary/40 sm:rounded-3xl sm:p-4"
              >
                {/* Video Iframe */}
                <div className="aspect-video w-full overflow-hidden rounded-xl md:rounded-2xl bg-black mb-4">
                  {videoId && (
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${videoId}`}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                      loading="lazy"
                    />
                  )}
                </div>

                {/* Video Info */}
                <div className="flex flex-col flex-grow px-1">
                  <h3 className="min-h-[3rem] text-base font-semibold leading-snug text-white/90 transition-colors duration-500 group-hover:text-primary line-clamp-2 sm:text-lg">
                    {video.title}
                  </h3>

                  {/* Action Link */}
                  <a
                    href={video.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center text-xs font-bold uppercase tracking-wider text-gray-400 transition-all duration-500 group-hover:text-white"
                  >
                    Watch on YouTube
                    <span className="ml-2 transform group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </a>
                </div>

                {/* Subtle background glow */}
                <div className="hidden md:block absolute -bottom-10 -right-10 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all duration-500" />
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </section>
  );
};

export default YouTube;