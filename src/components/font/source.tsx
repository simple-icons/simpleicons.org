import {useRef, useState} from 'react';
import {
	IconDeviceDesktop,
	IconFilePlus,
	IconTypography,
} from '@tabler/icons-react';
import {Dialog} from '#components/ui/dialog.js';
import {useI18n} from '#hooks';

type LocalFont = {
	fullName: string;
	postscriptName: string;
	blob(): Promise<Blob>;
};
const {queryLocalFonts} = globalThis as typeof globalThis & {
	queryLocalFonts?: () => Promise<LocalFont[]>;
};

export default function FontSource({
	name,
	isSystem,
	onSelect,
}: {
	readonly name: string;
	readonly isSystem: boolean;
	readonly onSelect: (file?: Promise<Blob>) => void;
}) {
	const {i18n} = useI18n();
	const t = i18n.font;
	const input = useRef<HTMLInputElement>(null);
	const [fonts, setFonts] = useState<LocalFont[]>([]);
	const [query, setQuery] = useState('');
	const [denied, setDenied] = useState(false);
	const [dragging, setDragging] = useState(false);
	async function browse() {
		try {
			const list = await queryLocalFonts!.call(globalThis);
			setDenied(list.length === 0);
			setQuery('');
			setFonts(list.toSorted((a, b) => a.fullName.localeCompare(b.fullName)));
		} catch {
			setDenied(true);
		}
	}

	const matches = fonts.filter((font) =>
		font.fullName.toLowerCase().includes(query.trim().toLowerCase()),
	);
	function open(file?: File) {
		if (file) onSelect(Promise.resolve(file));
	}

	return (
		<section
			className="fg-source"
			data-dragging={dragging}
			onDragLeave={() => {
				setDragging(false);
			}}
			onDragOver={(event) => {
				event.preventDefault();
				setDragging(true);
			}}
			onDrop={(event) => {
				event.preventDefault();
				setDragging(false);
				open(event.dataTransfer.files[0]);
			}}
		>
			<h2 className="sr-only">{t.reference}</h2>
			<div className="fg-current">
				<IconTypography size={21} />
				<strong>{name || t.loading}</strong>
				{isSystem ? (
					<span>{t.estimated}</span>
				) : (
					<button
						type="button"
						onClick={() => {
							onSelect();
						}}
					>
						{t.restore}
					</button>
				)}
			</div>
			<div className="flex gap-2">
				{queryLocalFonts ? (
					<button
						className="ui-button flex-1"
						type="button"
						onClick={() => {
							void browse();
						}}
					>
						<IconDeviceDesktop size={17} />
						{t.system}
					</button>
				) : null}
				<button
					className="ui-button flex-1"
					type="button"
					onClick={() => input.current?.click()}
				>
					<IconFilePlus size={17} />
					{t.file}
				</button>
			</div>
			<input
				ref={input}
				hidden
				accept=".ttf,.otf"
				aria-label={t.file}
				type="file"
				onChange={(event) => {
					open(event.target.files?.[0]);
					event.target.value = '';
				}}
			/>
			<p className="fg-muted fg-drop">{t.drop}</p>
			{denied ? <p role="alert">{t.systemError}</p> : null}
			<Dialog
				isCloseVisible
				closeLabel={i18n.global.close}
				footer={null}
				isOpen={fonts.length > 0}
				title={t.system}
				onOpenChange={(value) => {
					if (!value) setFonts([]);
				}}
			>
				<h2 className="mb-4 text-lg font-semibold">{t.system}</h2>
				<input
					aria-label={t.search}
					className="fg-search"
					placeholder={t.search}
					type="search"
					value={query}
					onChange={(event) => {
						setQuery(event.target.value);
					}}
				/>
				<div className="fg-list">
					{matches.length === 0 && <p>{t.none}</p>}
					{matches.map((font) => (
						<button
							key={font.postscriptName}
							type="button"
							onClick={() => {
								setFonts([]);
								onSelect(font.blob());
							}}
						>
							{font.fullName}
						</button>
					))}
				</div>
			</Dialog>
		</section>
	);
}
