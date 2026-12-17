const input = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertMarkdown() {
  let markdown = input.value;

  // Headings (only at the start of a line)
  markdown = markdown.replace(/^ *### (.+)$/gm, "<h3>$1</h3>");
  markdown = markdown.replace(/^ *## (.+)$/gm, "<h2>$1</h2>");
  markdown = markdown.replace(/^ *# (.+)$/gm, "<h1>$1</h1>");

  // Blockquotes (only at the start of a line)
  markdown = markdown.replace(/^ *> (.+)$/gm, "<blockquote>$1</blockquote>");

  // Bold, before italic
  markdown = markdown.replace(/\*\*(.+?)\*\*(?!\*)/g, "<strong>$1</strong>");
  markdown = markdown.replace(/__(.+?)__(?!_)/g, "<strong>$1</strong>");

  // Italic
  markdown = markdown.replace(/\*(.+?)\*/g, "<em>$1</em>");
  markdown = markdown.replace(/_(.+?)_/g, "<em>$1</em>");

  // Images, before links
  markdown = markdown.replace(/!\[(.*?)\]\((.*?)\)/g, '<img alt="$1" src="$2">');

  // Links
  markdown = markdown.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');

  // Tests expect elements joined with no line breaks between them
  markdown = markdown.replace(/\n/g, "");

  return markdown;
}

input.addEventListener("input", () => {
  const html = convertMarkdown();
  htmlOutput.textContent = html;
  preview.innerHTML = html;
});
