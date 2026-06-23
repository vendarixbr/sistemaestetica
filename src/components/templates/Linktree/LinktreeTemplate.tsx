import { motion } from "framer-motion";
import {
  Globe,
  Instagram,
  Twitter,
  Youtube,
  Facebook,
  Linkedin,
  MessageCircle,
  Link as LinkIcon,
  Music,
  ShoppingBag,
  Mail,
  Phone,
  ExternalLink,
} from "lucide-react";
import type { LinktreeCopy, LinktreeImages } from "@/lib/types";

const ICON_MAP: Record<string, React.ElementType> = {
  globe: Globe,
  instagram: Instagram,
  twitter: Twitter,
  youtube: Youtube,
  facebook: Facebook,
  linkedin: Linkedin,
  "message-circle": MessageCircle,
  music: Music,
  shopping: ShoppingBag,
  mail: Mail,
  phone: Phone,
  link: LinkIcon,
};

interface LinktreeTemplateProps {
  copy: LinktreeCopy;
  images: LinktreeImages;
}

export function LinktreeTemplate({ copy, images }: LinktreeTemplateProps) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start py-16 px-4"
      style={{ backgroundColor: copy.bgColor ?? "#0F0F0F" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md flex flex-col items-center"
      >
        {/* Avatar */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {images.avatar ? (
            <img
              src={images.avatar}
              alt={copy.name}
              className="h-24 w-24 rounded-full object-cover ring-4"
              style={{ ringColor: copy.primaryColor }}
            />
          ) : (
            <div
              className="h-24 w-24 rounded-full flex items-center justify-center text-3xl font-bold"
              style={{ backgroundColor: copy.primaryColor, color: "#FFFFFF" }}
            >
              {copy.name.charAt(0).toUpperCase()}
            </div>
          )}
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-5 text-2xl font-bold"
          style={{ color: "#FFFFFF" }}
        >
          {copy.name}
        </motion.h1>

        {/* Bio */}
        {copy.bio && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-2 text-center text-sm leading-relaxed max-w-xs"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            {copy.bio}
          </motion.p>
        )}

        {/* Links */}
        <div className="mt-8 w-full space-y-3">
          {copy.links.map((link, i) => {
            const Icon = link.icon ? (ICON_MAP[link.icon] ?? ExternalLink) : ExternalLink;
            return (
              <motion.a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.35 + i * 0.07 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 w-full rounded-2xl px-5 py-4 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: copy.primaryColor,
                  color: "#FFFFFF",
                }}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="flex-1 text-center">{link.title}</span>
                <ExternalLink className="h-4 w-4 opacity-50 shrink-0" />
              </motion.a>
            );
          })}
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 text-xs"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          feito com{" "}
          <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>beinflux</span>
        </motion.p>
      </motion.div>
    </div>
  );
}
