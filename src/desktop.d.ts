interface UpdateStatus {
  state: "idle" | "unsupported" | "checking" | "latest" | "available" | "downloading" | "ready" | "error";
  version?: string;
  percent?: number;
  message?: string;
  checkedAt?: number;
}

// Present only when Folio runs as the desktop app (see electron/preload.cjs).
interface FolioDesktop {
  certificateRoots(): Promise<Uint8Array[]>;
  downloadCrl(url: string): Promise<Uint8Array | null>;
  /** The UI language code ("en", "cs", "de", …), decided by the main process from the system language. */
  language?: string;
  /** `note` says where a converted Word document's PDF was saved. */
  onOpenFile(callback: (name: string, data: Uint8Array, note?: string, token?: string, path?: string) => void): () => void;
  /** The disk path of a picked or dropped PDF, which saveFile may then overwrite. */
  pathForFile?(file: File): string | undefined;
  /** Overwrites a PDF that was opened from disk (its path came from onOpenFile or pathForFile). */
  saveFile?(path: string, data: Uint8Array): Promise<boolean>;
  /** Asks where to save a document that has no file; resolves to the chosen path, or null if cancelled. */
  saveFileAs?(name: string, data: Uint8Array): Promise<string | null>;
  /** Whether a file remembered in Recent still holds the document with this content key. */
  verifyFile?(path: string, id: string): Promise<boolean>;
  /** Closing Folio asks the page to save every tab with unsaved changes; resolve true when all were saved. */
  onSaveAll?(callback: () => Promise<boolean>): () => void;
  onConverting(callback: (name: string, token: string) => void): () => void;
  onOpenFailed(callback: (message: string, token: string) => void): () => void;
  onTabCommand(callback: (command: "new" | "close" | "next" | "previous") => void): () => void;
  openDocument(file: File): Promise<{ name: string; data: Uint8Array; note?: string }>;
  ready(): Promise<boolean>;
  /** The language chosen in Settings ("auto" or a code) and the one Folio runs in now. */
  getLanguageSetting?(): Promise<{ setting: string; current: string }>;
  setLanguageSetting?(value: string): Promise<string>;
  /** Closes Folio (asking about unsaved changes as usual) and starts it again. */
  relaunch?(): void;
  /** Shows a native right-click menu with these labels; resolves to the chosen index, or null when dismissed. */
  contextMenu?(labels: string[]): Promise<number | null>;
  /** Puts the Folio window into full screen or back. */
  setFullScreen?(on: boolean): void;
  /** Called whenever the window enters or leaves full screen. */
  onFullScreenChange?(callback: (on: boolean) => void): () => void;
  /** Null when the user declines to open an address on their computer or local network. */
  fetchPdf(url: string): Promise<{ name: string; data: Uint8Array } | null>;
  getAppInfo(): Promise<{ version: string; mode: "development" | "portable" | "installed" | "appimage" | "package"; location: string; platform: string;
    /** True when updates are announced with a download link instead of installed (unsigned macOS builds). */
    notifyOnly: boolean }>;
  /** "win32", "darwin", or "linux". */
  platform: string;
  /** Opens the releases page (macOS, where updates are downloaded manually). */
  openDownload(): Promise<void>;
  openInstallation(): Promise<string>;
  setTheme(theme: string): void;
  installUpdate(): void;
  onUpdateStatus(callback: (status: UpdateStatus) => void): () => void;
  checkForUpdates(): void;
  getAutoUpdateEnabled(): Promise<boolean>;
  setAutoUpdateEnabled(enabled: boolean): Promise<boolean>;
  ai: FolioAi;
}

interface AiStatus {
  chatgpt: { connected: boolean; email: string; name: string; welcomeSeen: boolean; encrypted: boolean };
  claude: { installed: boolean; loggedIn: boolean; version?: string; subscription?: boolean; authMethod?: string };
}

interface AiMessage {
  role: "user" | "assistant";
  content: string;
  context?: { text: string; page: number };
}

interface AiEvent {
  id: string;
  type: "delta" | "done" | "error";
  text?: string;
  message?: string;
  code?: string;
  link?: string;
}

interface FolioAi {
  status(): Promise<AiStatus>;
  signInChatGPT(): Promise<{ ok: boolean; status?: AiStatus["chatgpt"]; error?: string }>;
  signOutChatGPT(): Promise<AiStatus["chatgpt"]>;
  chatgptWelcomeSeen(): Promise<boolean>;
  chatgptModels(): Promise<{ ok: boolean; models?: { id: string; name: string }[]; error?: string; code?: string }>;
  recheckClaude(): Promise<AiStatus["claude"]>;
  ask(request: { id: string; provider: "chatgpt" | "claude"; model: string; document: { name: string; text: string; truncated: boolean };
    messages: AiMessage[] }): Promise<boolean>;
  cancel(id: string): Promise<boolean>;
  onEvent(callback: (event: AiEvent) => void): () => void;
}

interface Window {
  folioDesktop?: FolioDesktop;
}
