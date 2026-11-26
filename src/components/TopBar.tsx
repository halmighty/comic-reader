import { Pause, Play, Loader2 } from 'lucide-react';

interface TopBarProps {
  activeWorkspace: 'story' | 'custom';
  onSelectWorkspace: (workspace: 'story' | 'custom') => void;
  onJumpToSection: (sectionId: string) => void;
  isPlaying: boolean;
  isLoadingActive: boolean;
  onPrimaryPlayToggle: () => void;
}

export function TopBar({
  activeWorkspace,
  onSelectWorkspace,
  onJumpToSection,
  isPlaying,
  isLoadingActive,
  onPrimaryPlayToggle,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#F4F1EA]/10 bg-[#09090B]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element literary wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectWorkspace('story');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-literary text-lg font-semibold italic tracking-tight text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43]"
        >
          Thanh Âm Bến Đá
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A19E95]">
          <button
            type="button"
            onClick={() => {
              onSelectWorkspace('story');
              onJumpToSection('ban-thao');
            }}
            className={`cursor-pointer py-1 transition-colors duration-150 whitespace-nowrap shrink-0 hover:text-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43] ${
              activeWorkspace === 'story' ? 'text-[#F4F1EA] underline underline-offset-8 decoration-[#D99B43]' : ''
            }`}
          >
            Bản thảo
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectWorkspace('story');
              onJumpToSection('danh-sach-hoi');
            }}
            className="cursor-pointer py-1 transition-colors duration-150 whitespace-nowrap shrink-0 hover:text-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43]"
          >
            Chia hồi
          </button>
          <button
            type="button"
            onClick={() => {
              onJumpToSection('phong-thu-giong');
            }}
            className="cursor-pointer py-1 transition-colors duration-150 whitespace-nowrap shrink-0 hover:text-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43]"
          >
            Phòng thu giọng
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectWorkspace('custom');
              onJumpToSection('van-ban-rieng');
            }}
            className={`cursor-pointer py-1 transition-colors duration-150 whitespace-nowrap shrink-0 hover:text-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43] ${
              activeWorkspace === 'custom' ? 'text-[#F4F1EA] underline underline-offset-8 decoration-[#D99B43]' : ''
            }`}
          >
            Văn bản riêng
          </button>
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryPlayToggle}
            disabled={isLoadingActive}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md bg-[#D99B43] px-4 py-2 text-xs font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#E5AC58] disabled:cursor-wait disabled:opacity-75 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
          >
            {isLoadingActive ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" />
            )}
            <span>{isLoadingActive ? 'Đang tạo giọng' : isPlaying ? 'Tạm dừng' : 'Nghe truyện'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
