import type { Component } from "nsh";
import { Demo as AnimatedBadgeDemo } from "./motion/animated-badge";
import { Demo as AnimatedNumberDemo } from "./motion/animated-number";
import { Demo as AccordionDemo } from "./motion/accordion";
import { Demo as AlertDemo } from "./motion/alert";
import { Demo as AspectRatioDemo } from "./motion/aspect-ratio";
import { Demo as AvatarGroupDemo } from "./motion/avatar-group";
import { Demo as BouncyAccordionDemo } from "./motion/bouncy-accordion";
import { Demo as BreadcrumbDemo } from "./motion/breadcrumb";
import { Demo as ButtonDemo } from "./motion/button";
import { Demo as CardDemo } from "./motion/card";
import { Demo as CheckboxDemo } from "./motion/checkbox";
import { Demo as CollapsibleDemo } from "./motion/collapsible";
import { Demo as InputDemo } from "./motion/input";
import { Demo as LoaderDemo } from "./motion/loader";
import { Demo as PaginationDemo } from "./motion/pagination";
import { Demo as RadioDemo } from "./motion/radio";
import { Demo as RangeSliderDemo } from "./motion/range-slider";
import { Demo as SelectDemo } from "./motion/select";
import { Demo as SwitchDemo } from "./motion/switch";
import { Demo as TabsDemo } from "./motion/tabs";
import { Demo as DropdownMenuDemo } from "./motion/dropdown-menu";
import { Demo as ContextMenuDemo } from "./motion/context-menu";
import { Demo as PopoverDemo } from "./motion/popover";
import { Demo as DrawerDemo } from "./motion/drawer";
import { Demo as BottomSheetDemo } from "./motion/bottom-sheet";
import { Demo as MorphingModalDemo } from "./motion/morphing-modal";
import { Demo as CenterMorphModalDemo } from "./motion/center-morph-modal";
import { Demo as AnimatedToastStackDemo } from "./motion/animated-toast-stack";
import { Demo as ComboboxDemo } from "./motion/combobox";
import { Demo as MultiSelectDemo } from "./motion/multi-select";
import { Demo as DateRangePickerDemo } from "./motion/date-range-picker";
import { Demo as ColorPickerDemo } from "./motion/color-picker";
import { Demo as ColorSelectorDemo } from "./motion/color-selector";
import { Demo as FileTreeDemo } from "./motion/file-tree";
import { Demo as TableDemo } from "./motion/table";
import { Demo as ThemeToggleDemo } from "./motion/theme-toggle";
import { Demo as CommandPaletteDemo } from "./blocks/command-palette";
import { Demo as OtpInputDemo } from "./blocks/otp-input";
import { Demo as SignupFormDemo } from "./blocks/signup-form";
import { Demo as MorphingSearchDemo } from "./blocks/morphing-search";
import { Demo as DynamicIslandDemo } from "./blocks/dynamic-island";
import { Demo as FileUploadDemo } from "./blocks/file-upload";
import { Demo as ExpandableActionBarDemo } from "./blocks/expandable-action-bar";
import { Demo as OverflowActionsDemo } from "./blocks/overflow-actions";
import { Demo as ExpandableTabsDemo } from "./blocks/expandable-tabs";
import { Demo as MorphingTabsDemo } from "./blocks/morphing-tabs";
import { Demo as NotificationStackDemo } from "./blocks/notification-stack";
import { Demo as FeedbackWidgetDemo } from "./blocks/feedback-widget";
import { Demo as NotFoundDemo } from "./blocks/not-found";
import { Demo as VoiceOrbDemo } from "./agents/voice-orb";
import { Demo as VoiceNoteDemo } from "./agents/voice-note";
import { Demo as ContextMeterDemo } from "./agents/context-meter";
import { Demo as MessageBubbleDemo } from "./agents/message-bubble";
import { Demo as MessageDemo } from "./agents/message";
import { Demo as MessageScrollerDemo } from "./agents/message-scroller";
import { Demo as PromptInputDemo } from "./agents/prompt-input";
import { Demo as TodoListDemo } from "./agents/todo-list";
import { Demo as CodeBlockDemo } from "./agents/code-block";
import { Demo as ApprovalCardDemo } from "./agents/approval-card";
import { Demo as FileDiffDemo } from "./agents/file-diff";
import { Demo as ToolResultDemo } from "./agents/tool-result";
import { Demo as StreamingResponseDemo } from "./agents/streaming-response";
import { Demo as ImageGenerationDemo } from "./agents/image-generation";
import { Demo as ToolApprovalDemo } from "./agents/tool-approval";
import { Demo as CitationsDemo } from "./agents/citations";
import { Demo as AgentActivityDemo } from "./agents/agent-activity";
import { Demo as LoadingStatesDemo } from "./agents/loading-states";
import { Demo as AiSidebarDemo } from "./agents/ai-sidebar";
import { Demo as ChatAppDemo } from "./agents/chat-app";
import { Demo as LineChartDemo } from "./charts/line-chart";
import { Demo as BarChartDemo } from "./charts/bar-chart";
import { Demo as SparklineDemo } from "./charts/sparkline";
import { Demo as SankeyChartDemo } from "./charts/sankey-chart";
import { Demo as TreemapDemo } from "./charts/treemap";
import { Demo as CandlestickChartDemo } from "./charts/candlestick-chart";
import { Demo as DonutChartDemo } from "./charts/donut-chart";
import { Demo as VolumeProfileDemo } from "./charts/volume-profile";
import { Demo as StatusBarDemo } from "./charts/status-bar";
import { Demo as CompositionChartDemo } from "./charts/composition-chart";
import { Demo as FunnelChartDemo } from "./charts/funnel-chart";
import { Demo as LiquidityHeatmapDemo } from "./charts/liquidity-heatmap";
import { Demo as BumpChartDemo } from "./charts/bump-chart";
import { Demo as OrderBookDemo } from "./charts/order-book";
import { Demo as HeatCalendarDemo } from "./charts/heat-calendar";
import { Demo as ReturnsCalendarDemo } from "./charts/returns-calendar";
import { Demo as PriceTargetFanDemo } from "./charts/price-target-fan";
import { Demo as MarqueeDemo } from "./motion/marquee";
import { Demo as TimelineDemo } from "./motion/timeline";
import { Demo as TiltCardDemo } from "./motion/tilt-card";
import { Demo as ExpandingArrowButtonDemo } from "./motion/expanding-arrow-button";
import { Demo as ExpandableControlDemo } from "./motion/expandable-control";
import { Demo as AdaptiveStepperDemo } from "./motion/adaptive-stepper";
import { Demo as ActionSwapDemo } from "./motion/action-swap";
import { Demo as BookshelfDemo } from "./motion/bookshelf";
import { Demo as BeforeAfterSliderDemo } from "./motion/before-after-slider";
import { Demo as ArcPickerDemo } from "./motion/arc-picker";
import { Demo as SortableStackDemo } from "./motion/sortable-stack";
import { Demo as ImageViewerDemo } from "./motion/image-viewer";
import { Demo as PullToRefreshDemo } from "./motion/pull-to-refresh";
import { Demo as SharedLayoutBgDemo } from "./motion/shared-layout-bg";
import { Demo as BounceSidebarDemo } from "./motion/bounce-sidebar";
import { Demo as AnimatedSidebarDemo } from "./motion/animated-sidebar";
import { Demo as PreviewRailDemo } from "./motion/preview-rail";
import { Demo as DockDemo } from "./motion/dock";
import { Demo as TextAnimationDemo } from "./motion/text-animation";
import { Demo as WaveRevealDemo } from "./motion/wave-reveal";
import { Demo as QrCodeDemo } from "./motion/qr-code";
import { Demo as ScrollAnimationDemo } from "./motion/scroll-animation";
import { Demo as WheelPickerDemo } from "./motion/wheel-picker";
import { Demo as ShaderBackgroundDemo } from "./motion/shader-background";
import { Demo as CylinderCarouselDemo } from "./motion/cylinder-carousel";
import { Demo as CrashDemo } from "./casino/crash";
import { Demo as MinesDemo } from "./casino/mines";
import { Demo as PlinkoDemo } from "./casino/plinko";
import { Demo as SlideGameDemo } from "./casino/slide-game";
import { Demo as InfiniteMasonryDemo } from "./blocks/infinite-masonry";
import { Demo as ProjectFolderDemo } from "./blocks/project-folder";
import { Demo as CardFolderDemo } from "./blocks/card-folder";
import { Demo as KnockoutBracketDemo } from "./blocks/knockout-bracket";
import { Demo as AvailabilitySchedulerDemo } from "./blocks/availability-scheduler";
import { Demo as FlightSeatMapDemo } from "./blocks/flight-seat-map";
import { Demo as SwapDemo } from "./blocks/swap";
import { Demo as SwipeDeckDemo } from "./blocks/swipe-deck";
import { Demo as SwipeableListDemo } from "./blocks/swipeable-list";
import { Demo as PredictionMarketDemo } from "./blocks/prediction-market";
import { Demo as WalletCardDemo } from "./blocks/wallet-card";
import { Demo as CardDealerDemo } from "./blocks/card-dealer";
import { Demo as BloomMenuDemo } from "./blocks/bloom-menu";
import { Demo as SoundKitDemo } from "./sounds/sound-kit";
import { Demo as TapSoundDemo } from "./sounds/tap-sound";
import { Demo as PressSoundDemo } from "./sounds/press-sound";
import { Demo as TypeSoundDemo } from "./sounds/type-sound";
import { Demo as SelectSoundDemo } from "./sounds/select-sound";
import { Demo as ToggleSoundDemo } from "./sounds/toggle-sound";
import { Demo as OpenSoundDemo } from "./sounds/open-sound";
import { Demo as CloseSoundDemo } from "./sounds/close-sound";
import { Demo as NavigateSoundDemo } from "./sounds/navigate-sound";
import { Demo as SuccessSoundDemo } from "./sounds/success-sound";
import { Demo as ErrorSoundDemo } from "./sounds/error-sound";
import { Demo as WarningSoundDemo } from "./sounds/warning-sound";
import { Demo as NotifySoundDemo } from "./sounds/notify-sound";
import { Demo as CopySoundDemo } from "./sounds/copy-sound";
import { Demo as DeleteSoundDemo } from "./sounds/delete-sound";
import { Demo as DropSoundDemo } from "./sounds/drop-sound";
import { Demo as TickSoundDemo } from "./sounds/tick-sound";
import { Demo as BellSoundDemo } from "./sounds/bell-sound";
import { Demo as BubbleSoundDemo } from "./sounds/bubble-sound";
import { Demo as BurstSoundDemo } from "./sounds/burst-sound";
import { Demo as BuzzSoundDemo } from "./sounds/buzz-sound";
import { Demo as CameraSoundDemo } from "./sounds/camera-sound";
import { Demo as CheckSoundDemo } from "./sounds/check-sound";
import { Demo as ChimeSoundDemo } from "./sounds/chime-sound";
import { Demo as CoinSoundDemo } from "./sounds/coin-sound";
import { Demo as CollapseSoundDemo } from "./sounds/collapse-sound";
import { Demo as ConnectSoundDemo } from "./sounds/connect-sound";
import { Demo as DisconnectSoundDemo } from "./sounds/disconnect-sound";
import { Demo as DismissSoundDemo } from "./sounds/dismiss-sound";
import { Demo as DockSoundDemo } from "./sounds/dock-sound";
import { Demo as ExpandSoundDemo } from "./sounds/expand-sound";
import { Demo as HeartSoundDemo } from "./sounds/heart-sound";
import { Demo as LiftSoundDemo } from "./sounds/lift-sound";
import { Demo as LockSoundDemo } from "./sounds/lock-sound";
import { Demo as PingSoundDemo } from "./sounds/ping-sound";
import { Demo as PopSoundDemo } from "./sounds/pop-sound";
import { Demo as ReceiveSoundDemo } from "./sounds/receive-sound";
import { Demo as RefreshSoundDemo } from "./sounds/refresh-sound";
import { Demo as RevealSoundDemo } from "./sounds/reveal-sound";
import { Demo as SendSoundDemo } from "./sounds/send-sound";
import { Demo as ShutterSoundDemo } from "./sounds/shutter-sound";
import { Demo as SnapSoundDemo } from "./sounds/snap-sound";
import { Demo as StarSoundDemo } from "./sounds/star-sound";
import { Demo as SwipeSoundDemo } from "./sounds/swipe-sound";
import { Demo as SwitchSoundDemo } from "./sounds/switch-sound";
import { Demo as TimerSoundDemo } from "./sounds/timer-sound";
import { Demo as TrashSoundDemo } from "./sounds/trash-sound";
import { Demo as UnlockSoundDemo } from "./sounds/unlock-sound";
import { Demo as WhisperSoundDemo } from "./sounds/whisper-sound";
import { Demo as TooltipDemo } from "./motion/tooltip";
import { Demo as LikeButtonDemo } from "./motion/like-button";
import { Demo as BookmarkButtonDemo } from "./motion/bookmark-button";
import { Demo as UpvoteButtonDemo } from "./motion/upvote-button";
import { Demo as CopyButtonDemo } from "./motion/copy-button";
import { Demo as TextMorphDemo } from "./motion/text-morph";
import { Demo as FollowButtonDemo } from "./motion/follow-button";
import { Demo as StarRatingDemo } from "./motion/star-rating";
import { Demo as AddToCartDemo } from "./motion/add-to-cart";
import { Demo as DeleteButtonDemo } from "./motion/delete-button";
import { Demo as DownloadButtonDemo } from "./motion/download-button";
import { Demo as SendButtonDemo } from "./motion/send-button";
import { Demo as RefreshButtonDemo } from "./motion/refresh-button";
import { Demo as MessageStatusDemo } from "./motion/message-status";
import { Demo as NotificationBellDemo } from "./motion/notification-bell";
import { Demo as ReactionPickerDemo } from "./motion/reaction-picker";
import { Demo as ShareButtonDemo } from "./motion/share-button";
import { Demo as MuteToggleDemo } from "./motion/mute-toggle";
import { Demo as LockToggleDemo } from "./motion/lock-toggle";
import { Demo as PollVoteDemo } from "./motion/poll-vote";
import { Demo as StatusIconDemo } from "./motion/status-icon";
import { Demo as ConfettiDemo } from "./motion/confetti";
import { Demo as ClickBurstDemo } from "./motion/click-burst";
import { Demo as ClapButtonDemo } from "./motion/clap-button";
import { Demo as PasswordRevealDemo } from "./motion/password-reveal";
import { Demo as TaskCheckDemo } from "./motion/task-check";
import { Demo as ResendButtonDemo } from "./motion/resend-button";
import { Demo as PinButtonDemo } from "./motion/pin-button";
import { Demo as BackToTopDemo } from "./motion/back-to-top";

/** Live demos by catalog slug. A demo is a component with no props that
 * renders the ported component in its interactive states, the way be-ui's
 * previews do on the web. Entries land here as components are ported
 * (see PORTING.md). Keep in sync with PORTED in lib/catalog.ts. */
export const DEMOS: Record<string, Component> = {
  "animated-badge": AnimatedBadgeDemo,
  number: AnimatedNumberDemo,
  alert: AlertDemo,
  "aspect-ratio": AspectRatioDemo,
  "avatar-group": AvatarGroupDemo,
  "bouncy-accordion": BouncyAccordionDemo,
  breadcrumb: BreadcrumbDemo,
  button: ButtonDemo,
  card: CardDemo,
  checkbox: CheckboxDemo,
  collapsible: CollapsibleDemo,
  input: InputDemo,
  loader: LoaderDemo,
  pagination: PaginationDemo,
  radio: RadioDemo,
  "range-slider": RangeSliderDemo,
  select: SelectDemo,
  switch: SwitchDemo,
  tabs: TabsDemo,
  tooltip: TooltipDemo,
  "like-button": LikeButtonDemo,
  "bookmark-button": BookmarkButtonDemo,
  "upvote-button": UpvoteButtonDemo,
  "copy-button": CopyButtonDemo,
  "text-morph": TextMorphDemo,
  "follow-button": FollowButtonDemo,
  "star-rating": StarRatingDemo,
  "add-to-cart": AddToCartDemo,
  "delete-button": DeleteButtonDemo,
  "download-button": DownloadButtonDemo,
  "send-button": SendButtonDemo,
  "refresh-button": RefreshButtonDemo,
  "message-status": MessageStatusDemo,
  "notification-bell": NotificationBellDemo,
  "reaction-picker": ReactionPickerDemo,
  "share-button": ShareButtonDemo,
  "mute-toggle": MuteToggleDemo,
  "lock-toggle": LockToggleDemo,
  "poll-vote": PollVoteDemo,
  "status-icon": StatusIconDemo,
  "confetti": ConfettiDemo,
  "click-burst": ClickBurstDemo,
  "clap-button": ClapButtonDemo,
  "password-reveal": PasswordRevealDemo,
  "task-check": TaskCheckDemo,
  "resend-button": ResendButtonDemo,
  "pin-button": PinButtonDemo,
  "back-to-top": BackToTopDemo,
  "dropdown-menu": DropdownMenuDemo,
  "context-menu": ContextMenuDemo,
  "popover": PopoverDemo,
  "drawer": DrawerDemo,
  "bottom-sheet": BottomSheetDemo,
  "morphing-modal": MorphingModalDemo,
  "center-morph-modal": CenterMorphModalDemo,
  "animated-toast-stack": AnimatedToastStackDemo,
  "combobox": ComboboxDemo,
  "multi-select": MultiSelectDemo,
  "date-range-picker": DateRangePickerDemo,
  "color-picker": ColorPickerDemo,
  "color-selector": ColorSelectorDemo,
  "file-tree": FileTreeDemo,
  "table": TableDemo,
  "theme-toggle": ThemeToggleDemo,
  "command-palette": CommandPaletteDemo,
  "otp-input": OtpInputDemo,
  "signup-form": SignupFormDemo,
  "morphing-search": MorphingSearchDemo,
  "dynamic-island": DynamicIslandDemo,
  "file-upload": FileUploadDemo,
  "expandable-action-bar": ExpandableActionBarDemo,
  "overflow-actions": OverflowActionsDemo,
  "expandable-tabs": ExpandableTabsDemo,
  "morphing-tabs": MorphingTabsDemo,
  "notification-stack": NotificationStackDemo,
  "feedback-widget": FeedbackWidgetDemo,
  "not-found": NotFoundDemo,
  "voice-orb": VoiceOrbDemo,
  "voice-note": VoiceNoteDemo,
  "context-meter": ContextMeterDemo,
  "message-bubble": MessageBubbleDemo,
  "message": MessageDemo,
  "message-scroller": MessageScrollerDemo,
  "prompt-input": PromptInputDemo,
  "todo-list": TodoListDemo,
  "code-block": CodeBlockDemo,
  "approval-card": ApprovalCardDemo,
  "file-diff": FileDiffDemo,
  "tool-result": ToolResultDemo,
  "streaming-response": StreamingResponseDemo,
  "image-generation": ImageGenerationDemo,
  "tool-approval": ToolApprovalDemo,
  "citations": CitationsDemo,
  "agent-activity": AgentActivityDemo,
  "loading-states": LoadingStatesDemo,
  "ai-sidebar": AiSidebarDemo,
  "chat-app": ChatAppDemo,
  "line-chart": LineChartDemo,
  "bar-chart": BarChartDemo,
  "sparkline": SparklineDemo,
  "sankey-chart": SankeyChartDemo,
  "treemap": TreemapDemo,
  "candlestick-chart": CandlestickChartDemo,
  "donut-chart": DonutChartDemo,
  "volume-profile": VolumeProfileDemo,
  "status-bar": StatusBarDemo,
  "composition-chart": CompositionChartDemo,
  "funnel-chart": FunnelChartDemo,
  "liquidity-heatmap": LiquidityHeatmapDemo,
  "bump-chart": BumpChartDemo,
  "order-book": OrderBookDemo,
  "heat-calendar": HeatCalendarDemo,
  "returns-calendar": ReturnsCalendarDemo,
  "price-target-fan": PriceTargetFanDemo,
  "marquee": MarqueeDemo,
  "timeline": TimelineDemo,
  "tilt-card": TiltCardDemo,
  "expanding-arrow-button": ExpandingArrowButtonDemo,
  "expandable-control": ExpandableControlDemo,
  "adaptive-stepper": AdaptiveStepperDemo,
  "action-swap": ActionSwapDemo,
  "bookshelf": BookshelfDemo,
  "before-after-slider": BeforeAfterSliderDemo,
  "arc-picker": ArcPickerDemo,
  "sortable-stack": SortableStackDemo,
  "image-viewer": ImageViewerDemo,
  "pull-to-refresh": PullToRefreshDemo,
  "shared-layout-bg": SharedLayoutBgDemo,
  "bounce-sidebar": BounceSidebarDemo,
  "animated-sidebar": AnimatedSidebarDemo,
  "preview-rail": PreviewRailDemo,
  "dock": DockDemo,
  "text-animation": TextAnimationDemo,
  "wave-reveal": WaveRevealDemo,
  "qr-code": QrCodeDemo,
  "scroll-animation": ScrollAnimationDemo,
  "wheel-picker": WheelPickerDemo,
  "shader-background": ShaderBackgroundDemo,
  "cylinder-carousel": CylinderCarouselDemo,
  "crash": CrashDemo,
  "mines": MinesDemo,
  "plinko": PlinkoDemo,
  "slide-game": SlideGameDemo,
  "infinite-masonry": InfiniteMasonryDemo,
  "project-folder": ProjectFolderDemo,
  "card-folder": CardFolderDemo,
  "knockout-bracket": KnockoutBracketDemo,
  "availability-scheduler": AvailabilitySchedulerDemo,
  "flight-seat-map": FlightSeatMapDemo,
  "swap": SwapDemo,
  "swipe-deck": SwipeDeckDemo,
  "swipeable-list": SwipeableListDemo,
  "prediction-market": PredictionMarketDemo,
  "wallet-card": WalletCardDemo,
  "card-dealer": CardDealerDemo,
  "bloom-menu": BloomMenuDemo,
  "sound-kit": SoundKitDemo,
  "tap-sound": TapSoundDemo,
  "press-sound": PressSoundDemo,
  "type-sound": TypeSoundDemo,
  "select-sound": SelectSoundDemo,
  "toggle-sound": ToggleSoundDemo,
  "open-sound": OpenSoundDemo,
  "close-sound": CloseSoundDemo,
  "navigate-sound": NavigateSoundDemo,
  "success-sound": SuccessSoundDemo,
  "error-sound": ErrorSoundDemo,
  "warning-sound": WarningSoundDemo,
  "notify-sound": NotifySoundDemo,
  "copy-sound": CopySoundDemo,
  "delete-sound": DeleteSoundDemo,
  "drop-sound": DropSoundDemo,
  "tick-sound": TickSoundDemo,
  "bell-sound": BellSoundDemo,
  "bubble-sound": BubbleSoundDemo,
  "burst-sound": BurstSoundDemo,
  "buzz-sound": BuzzSoundDemo,
  "camera-sound": CameraSoundDemo,
  "check-sound": CheckSoundDemo,
  "chime-sound": ChimeSoundDemo,
  "coin-sound": CoinSoundDemo,
  "collapse-sound": CollapseSoundDemo,
  "connect-sound": ConnectSoundDemo,
  "disconnect-sound": DisconnectSoundDemo,
  "dismiss-sound": DismissSoundDemo,
  "dock-sound": DockSoundDemo,
  "expand-sound": ExpandSoundDemo,
  "heart-sound": HeartSoundDemo,
  "lift-sound": LiftSoundDemo,
  "lock-sound": LockSoundDemo,
  "ping-sound": PingSoundDemo,
  "pop-sound": PopSoundDemo,
  "receive-sound": ReceiveSoundDemo,
  "refresh-sound": RefreshSoundDemo,
  "reveal-sound": RevealSoundDemo,
  "send-sound": SendSoundDemo,
  "shutter-sound": ShutterSoundDemo,
  "snap-sound": SnapSoundDemo,
  "star-sound": StarSoundDemo,
  "swipe-sound": SwipeSoundDemo,
  "switch-sound": SwitchSoundDemo,
  "timer-sound": TimerSoundDemo,
  "trash-sound": TrashSoundDemo,
  "unlock-sound": UnlockSoundDemo,
  "whisper-sound": WhisperSoundDemo,
};
