function collectStamp(id, button, marker) {
  const key = 'stamp-' + id;
  if(localStorage.getItem(key) !== 'true') {
    localStorage.setItem(key,'true');
    stampCount++;
    button.innerText = '取得済み';
    button.disabled = true;

    marker.setIcon(L.divIcon({
      className:'',
      html:'<div class="aed-icon aed-icon-collected glow">AED</div>',
      iconSize:[32,32],
      iconAnchor:[16,32]
    }));

    // ✅ バイブレーション（スマホのみ）
    if (navigator.vibrate) {
      navigator.vibrate(300); // 300ms振動
    }

    updateStampCount();
    if(stampCount === aedLocations.length) showCompletionModal();
  }
}
