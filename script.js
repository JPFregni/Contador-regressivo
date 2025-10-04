let intervalo
const mediaDark = window.matchMedia('(prefers-color-scheme: dark)')

// ========== TEMA ==========
function aplicarTema(tema) {
  document.body.classList.remove('dark')
  if (tema === 'escuro') {
    document.body.classList.add('dark')
  } else if (tema === 'auto' && mediaDark.matches) {
    document.body.classList.add('dark')
  }
  document.getElementById('tema').value = tema
  localStorage.setItem('temaSelecionado', tema)
}

function trocarTema() {
  aplicarTema(document.getElementById('tema').value)
}

mediaDark.addEventListener('change', () => {
  const temaAtual = localStorage.getItem('temaSelecionado') || 'claro'
  if (temaAtual === 'auto') aplicarTema('auto')
})

// ========== CONTAGEM ==========
function iniciarContagem(dataAlvo) {
  clearInterval(intervalo)
  intervalo = setInterval(() => {
    const agora = new Date().getTime()
    const distancia = dataAlvo - agora
    if (distancia <= 0) {
      clearInterval(intervalo)
      document.getElementById('contador').innerText = '🎉 O momento chegou!'
      return
    }
    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24))
    const horas = Math.floor(
      (distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    )
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60))
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000)
    document.getElementById(
      'contador'
    ).innerText = `${dias}d ${horas}h ${minutos}m ${segundos}s restantes`
  }, 1000)
}

function atualizarLinkCompartilhamento() {
  const url = window.location.href
  const linkWhatsApp = `https://wa.me/?text=${encodeURIComponent(
    'Confira este contador: ' + url
  )}`
  document.getElementById('whatsappBtn').href = linkWhatsApp
  document.getElementById('linkGerado').innerHTML = `
    📎 Link para compartilhar:<br>
    <a class="link" href="${url}" target="_blank">${url}</a>
  `
}

// ========== MODAL ==========
function abrirModal() {
  document.getElementById('modalNova').style.display = 'flex'
}

function fecharModal() {
  document.getElementById('modalNova').style.display = 'none'
}

function criarNovaContagem() {
  const data = document.getElementById('novaData').value
  const msg = document.getElementById('novaMensagem').value.trim()
  if (!data) return alert('Selecione uma data e hora.')
  const url = new URL(window.location.href.split('?')[0])
  url.searchParams.set('data', new Date(data).toISOString())
  if (msg) url.searchParams.set('mensagem', encodeURIComponent(msg))
  window.location.href = url.toString()
}

// ========== INICIALIZAÇÃO ==========
window.addEventListener('DOMContentLoaded', () => {
  aplicarTema(localStorage.getItem('temaSelecionado') || 'claro')
  const params = new URLSearchParams(window.location.search)
  if (params.has('data')) {
    const data = new Date(params.get('data')).getTime()
    const msg = params.get('mensagem')
    if (!isNaN(data)) {
      if (msg)
        document.getElementById('mensagemDisplay').innerText =
          decodeURIComponent(msg)
      iniciarContagem(data)
      atualizarLinkCompartilhamento()
    }
  }
})
