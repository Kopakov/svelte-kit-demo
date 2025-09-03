<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { Editor } from '@tiptap/core';
  import StarterKit from '@tiptap/starter-kit';
  import Link from '@tiptap/extension-link';
  import Image from '@tiptap/extension-image';
  import Table from '@tiptap/extension-table';
  import TableRow from '@tiptap/extension-table-row';
  import TableCell from '@tiptap/extension-table-cell';
  import TableHeader from '@tiptap/extension-table-header';
  import { 
    Bold, 
    Italic, 
    Underline, 
    Strikethrough,
    List,
    ListOrdered,
    Quote,
    Code,
    Link as LinkIcon,
    Image as ImageIcon,
    Table as TableIcon,
    Undo,
    Redo,
    Heading1,
    Heading2,
    Heading3
  } from 'lucide-svelte';
  
  export let content = '';
  export let placeholder = 'Start writing...';
  
  let editor: Editor;
  let editorElement: HTMLDivElement;
  
  onMount(() => {
    editor = new Editor({
      element: editorElement,
      extensions: [
        StarterKit,
        Link.configure({
          openOnClick: false,
          HTMLAttributes: {
            class: 'text-primary-600 underline',
          },
        }),
        Image.configure({
          HTMLAttributes: {
            class: 'max-w-full h-auto rounded-lg',
          },
        }),
        Table.configure({
          resizable: true,
        }),
        TableRow,
        TableHeader,
        TableCell,
      ],
      content,
      editorProps: {
        attributes: {
          class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none',
        },
      },
      onUpdate: ({ editor }) => {
        content = editor.getHTML();
      },
    });
    
    return () => {
      editor.destroy();
    };
  });
  
  onDestroy(() => {
    if (editor) {
      editor.destroy();
    }
  });
  
  function toggleBold() {
    editor.chain().focus().toggleBold().run();
  }
  
  function toggleItalic() {
    editor.chain().focus().toggleItalic().run();
  }
  
  function toggleStrike() {
    editor.chain().focus().toggleStrike().run();
  }
  
  function toggleBulletList() {
    editor.chain().focus().toggleBulletList().run();
  }
  
  function toggleOrderedList() {
    editor.chain().focus().toggleOrderedList().run();
  }
  
  function toggleBlockquote() {
    editor.chain().focus().toggleBlockquote().run();
  }
  
  function toggleCodeBlock() {
    editor.chain().focus().toggleCodeBlock().run();
  }
  
  function setHeading(level: 1 | 2 | 3) {
    editor.chain().focus().toggleHeading({ level }).run();
  }
  
  function addLink() {
    const url = window.prompt('Enter URL:');
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  }
  
  function addImage() {
    const url = window.prompt('Enter image URL:');
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }
  
  function addTable() {
    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
  }
  
  function undo() {
    editor.chain().focus().undo().run();
  }
  
  function redo() {
    editor.chain().focus().redo().run();
  }
</script>

<div class="border border-gray-200 rounded-lg bg-white">
  <!-- Toolbar -->
  <div class="border-b border-gray-200 p-3 flex flex-wrap items-center gap-2">
    <!-- Undo/Redo -->
    <div class="flex items-center border-r border-gray-200 pr-2 mr-2">
      <button
        on:click={undo}
        disabled={!editor?.can().undo()}
        class="p-2 hover:bg-gray-100 rounded disabled:opacity-50 disabled:cursor-not-allowed"
        title="Undo"
      >
        <Undo class="w-4 h-4" />
      </button>
      <button
        on:click={redo}
        disabled={!editor?.can().redo()}
        class="p-2 hover:bg-gray-100 rounded disabled:opacity-50 disabled:cursor-not-allowed"
        title="Redo"
      >
        <Redo class="w-4 h-4" />
      </button>
    </div>
    
    <!-- Headings -->
    <div class="flex items-center border-r border-gray-200 pr-2 mr-2">
      <button
        on:click={() => setHeading(1)}
        class="p-2 hover:bg-gray-100 rounded {editor?.isActive('heading', { level: 1 }) ? 'bg-gray-100' : ''}"
        title="Heading 1"
      >
        <Heading1 class="w-4 h-4" />
      </button>
      <button
        on:click={() => setHeading(2)}
        class="p-2 hover:bg-gray-100 rounded {editor?.isActive('heading', { level: 2 }) ? 'bg-gray-100' : ''}"
        title="Heading 2"
      >
        <Heading2 class="w-4 h-4" />
      </button>
      <button
        on:click={() => setHeading(3)}
        class="p-2 hover:bg-gray-100 rounded {editor?.isActive('heading', { level: 3 }) ? 'bg-gray-100' : ''}"
        title="Heading 3"
      >
        <Heading3 class="w-4 h-4" />
      </button>
    </div>
    
    <!-- Text Formatting -->
    <div class="flex items-center border-r border-gray-200 pr-2 mr-2">
      <button
        on:click={toggleBold}
        class="p-2 hover:bg-gray-100 rounded {editor?.isActive('bold') ? 'bg-gray-100' : ''}"
        title="Bold"
      >
        <Bold class="w-4 h-4" />
      </button>
      <button
        on:click={toggleItalic}
        class="p-2 hover:bg-gray-100 rounded {editor?.isActive('italic') ? 'bg-gray-100' : ''}"
        title="Italic"
      >
        <Italic class="w-4 h-4" />
      </button>
      <button
        on:click={toggleStrike}
        class="p-2 hover:bg-gray-100 rounded {editor?.isActive('strike') ? 'bg-gray-100' : ''}"
        title="Strikethrough"
      >
        <Strikethrough class="w-4 h-4" />
      </button>
    </div>
    
    <!-- Lists -->
    <div class="flex items-center border-r border-gray-200 pr-2 mr-2">
      <button
        on:click={toggleBulletList}
        class="p-2 hover:bg-gray-100 rounded {editor?.isActive('bulletList') ? 'bg-gray-100' : ''}"
        title="Bullet List"
      >
        <List class="w-4 h-4" />
      </button>
      <button
        on:click={toggleOrderedList}
        class="p-2 hover:bg-gray-100 rounded {editor?.isActive('orderedList') ? 'bg-gray-100' : ''}"
        title="Numbered List"
      >
        <ListOrdered class="w-4 h-4" />
      </button>
    </div>
    
    <!-- Block Elements -->
    <div class="flex items-center border-r border-gray-200 pr-2 mr-2">
      <button
        on:click={toggleBlockquote}
        class="p-2 hover:bg-gray-100 rounded {editor?.isActive('blockquote') ? 'bg-gray-100' : ''}"
        title="Quote"
      >
        <Quote class="w-4 h-4" />
      </button>
      <button
        on:click={toggleCodeBlock}
        class="p-2 hover:bg-gray-100 rounded {editor?.isActive('codeBlock') ? 'bg-gray-100' : ''}"
        title="Code Block"
      >
        <Code class="w-4 h-4" />
      </button>
    </div>
    
    <!-- Media -->
    <div class="flex items-center">
      <button
        on:click={addLink}
        class="p-2 hover:bg-gray-100 rounded {editor?.isActive('link') ? 'bg-gray-100' : ''}"
        title="Add Link"
      >
        <LinkIcon class="w-4 h-4" />
      </button>
      <button
        on:click={addImage}
        class="p-2 hover:bg-gray-100 rounded"
        title="Add Image"
      >
        <ImageIcon class="w-4 h-4" />
      </button>
      <button
        on:click={addTable}
        class="p-2 hover:bg-gray-100 rounded"
        title="Add Table"
      >
        <TableIcon class="w-4 h-4" />
      </button>
    </div>
  </div>
  
  <!-- Editor Content -->
  <div bind:this={editorElement} class="min-h-[400px] p-4">
    {#if !editor}
      <div class="text-gray-400 italic">{placeholder}</div>
    {/if}
  </div>
</div>
