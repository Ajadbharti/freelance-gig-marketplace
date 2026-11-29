"use client";

import Link from "next/link";
import {
  Calendar,
  Clock,
  Download,
  ExternalLink,
  FileArchive,
  FileCode,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  MapPin,
  ShieldCheck,
  Star,
  Tag,
  Upload,
  User,
  X,
  Zap,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function ClientOrderDetailsPane({
  conversation,
  onClose,
  onOpenOfferModal,
}) {
  const { showToast } = useToast();

  if (!conversation) return null;

  const client = conversation.client;
  const gig = conversation.relatedGig;
  const order = conversation.relatedOrder;
  const sharedFiles = conversation.sharedFiles || [];

  function handleDownload(filename) {
    showToast(`Downloading file: ${filename}...`, "success");
  }

  function handleUploadShareFile() {
    showToast("Opening file uploader to share with client...", "info");
  }

  function getFileIcon(type) {
    const t = (type || "").toLowerCase();
    if (["png", "jpg", "jpeg", "webp", "gif"].includes(t)) {
      return <ImageIcon className="w-4 h-4 text-indigo-500" />;
    }
    if (["zip", "rar", "tar", "gz", "ipa"].includes(t)) {
      return <FileArchive className="w-4 h-4 text-amber-500" />;
    }
    if (["js", "ts", "jsx", "tsx", "py", "json", "yaml", "html", "css", "typescript"].includes(t)) {
      return <FileCode className="w-4 h-4 text-violet-500" />;
    }
    return <FileText className="w-4 h-4 text-rose-500" />;
  }

  function getStatusBadge(status) {
    switch (status) {
      case "In Progress":
        return "bg-blue-50 text-blue-700 border-blue-200/80";
      case "Delivered":
        return "bg-purple-50 text-purple-700 border-purple-200/80";
      case "Completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/80";
      case "New Request":
        return "bg-amber-50 text-amber-700 border-amber-200/80";
      case "Cancelled":
        return "bg-rose-50 text-rose-700 border-rose-200/80";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  }

  return (
    <div className="flex flex-col h-full bg-white border-l border-slate-200/90 rounded-2xl lg:rounded-l-none overflow-hidden shadow-xs">
      {/* Pane Header */}
      <div className="h-16 px-5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
        <h3 className="text-sm font-bold text-slate-900 font-headline">
          Project & Client Details
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          title="Close details pane"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Pane Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {/* 1. Client Card */}
        <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 text-center relative">
          <div className="relative inline-block mx-auto mb-3">
            <img
              src={client.avatar}
              alt={client.name}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white shadow-xs"
            />
            {client.online && (
              <span
                title="Online"
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow-2xs"
              />
            )}
          </div>

          <h4 className="text-base font-bold text-slate-900 font-headline">
            {client.name}
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">{client.title}</p>
          <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1 mt-1">
            <MapPin className="w-3 h-3" />
            {client.location}
          </p>

          {/* Client Stats Badges */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-200/60 text-left">
            <div className="bg-white p-2.5 rounded-xl border border-slate-200/70 shadow-2xs">
              <span className="text-[10px] text-slate-400 block font-medium">Rating</span>
              <div className="flex items-center gap-1 mt-0.5">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-bold text-slate-900">{client.rating?.toFixed(1) || "5.0"}</span>
              </div>
            </div>

            <div className="bg-white p-2.5 rounded-xl border border-slate-200/70 shadow-2xs">
              <span className="text-[10px] text-slate-400 block font-medium">Total Orders</span>
              <span className="text-xs font-bold text-slate-900 block mt-0.5">
                {client.totalOrders} with you
              </span>
            </div>
          </div>

          {/* Action button: View Client Profile */}
          <Link
            href={`/client/profile`}
            className="w-full mt-3 py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow-2xs cursor-pointer"
          >
            <User className="w-3.5 h-3.5 text-slate-500" />
            <span>View Client Profile</span>
          </Link>
        </div>

        {/* 2. Order Summary Card */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h5 className="text-xs font-bold text-slate-900 font-headline uppercase tracking-wider">
              Active Order
            </h5>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${getStatusBadge(
                order?.status
              )}`}
            >
              {order?.status}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Order ID</span>
              <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                #{order?.id}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Delivery Deadline</span>
              <div className="flex items-center gap-1 font-semibold text-slate-800">
                <Clock className="w-3.5 h-3.5 text-violet-600" />
                <span>{order?.deadline}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Escrow Security</span>
              <span className="text-emerald-700 font-medium text-[11px] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Secured
              </span>
            </div>

            {/* View Order Details button */}
            <Link
              href={`/dashboard/freelancer/orders`}
              className="w-full py-2.5 px-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow-xs cursor-pointer mt-2"
            >
              <span>View Order Details</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 3. Related Gig Info */}
        <div className="space-y-3">
          <h5 className="text-xs font-bold text-slate-900 font-headline uppercase tracking-wider">
            Related Gig
          </h5>

          <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center gap-3">
            <img
              src={gig?.cover}
              alt={gig?.title}
              className="w-14 h-14 rounded-xl object-cover shrink-0 ring-1 ring-slate-100"
            />
            <div className="min-w-0 flex-1">
              <h6 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                {gig?.title}
              </h6>
              <div className="flex items-center justify-between mt-1 text-[11px]">
                <span className="text-slate-500 truncate max-w-[120px]">{gig?.package}</span>
                <span className="font-bold text-violet-700">${gig?.amount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Shared Files Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h5 className="text-xs font-bold text-slate-900 font-headline uppercase tracking-wider flex items-center gap-1.5">
              <span>Shared Files</span>
              <span className="px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                {sharedFiles.length}
              </span>
            </h5>

            <button
              type="button"
              onClick={handleUploadShareFile}
              className="text-violet-600 hover:text-violet-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Upload className="w-3 h-3" />
              <span>Upload</span>
            </button>
          </div>

          {sharedFiles.length === 0 ? (
            <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center text-slate-400 text-xs">
              No files shared yet in this project.
            </div>
          ) : (
            <div className="space-y-2">
              {sharedFiles.map((file, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100/70 border border-slate-200/70 flex items-center justify-between gap-2.5 transition"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-1.5 rounded-lg bg-white border border-slate-200/80 shadow-2xs">
                      {getFileIcon(file.type)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-800 truncate max-w-[140px] sm:max-w-[160px]">
                        {file.name}
                      </p>
                      <span className="text-[10px] text-slate-400">
                        {file.size} • {file.date}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDownload(file.name)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-violet-700 hover:bg-white transition cursor-pointer"
                    title={`Download ${file.name}`}
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 5. Custom Offer / Freelancer Action */}
        <div className="pt-2">
          <button
            type="button"
            onClick={onOpenOfferModal}
            className="w-full py-2.5 px-3 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs hover:shadow-sm transition cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span>Send Custom Offer</span>
          </button>
        </div>
      </div>
    </div>
  );
}
