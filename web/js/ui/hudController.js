import { MASTERPIECE_BY_ID } from "app/data/masterpieces";
import { getCylinderZone } from "app/world/wingThemes";

function esc(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

export class HudController {
  constructor() {
    this.entryOverlay = document.getElementById("entry-overlay");
    this.enterBtn = document.getElementById("enter-museum-btn");
    this.crosshair = document.getElementById("crosshair");
    this.lookPrompt = document.getElementById("look-prompt");
    this.lookPromptKey = document.getElementById("look-prompt-key");
    this.lookPromptTitle = document.getElementById("look-prompt-title");
    this.lookPromptSub = document.getElementById("look-prompt-sub");
    this.statusToast = document.getElementById("status-toast");
    this.floatModeBadge = document.getElementById("float-mode-badge");
    this.floatModeActive = false;
    this.lineageLegendPill = document.getElementById("lineage-legend-pill");
    this.lastLineageKey = "";

    // Top-right persistent Docent tracker pill
    this.tourTrackerPill = document.getElementById("tour-tracker-pill");
    this.tourTrackerBtn = document.getElementById("tour-tracker-btn");
    this.trackerArrowWrap = document.getElementById("tracker-arrow-wrap");
    this.trackerArrowSvg = document.getElementById("tracker-arrow-svg");
    this.trackerMainText = document.getElementById("tracker-main-text");
    this.trackerDistBadge = document.getElementById("tracker-dist-badge");

    // Docent subtitle bar
    this.docentSubBar = document.getElementById("docent-subtitle-bar");
    this.docentSubName = document.getElementById("docent-sub-name");
    this.docentVoiceEq = document.getElementById("docent-voice-eq");
    this.docentSubTour = document.getElementById("docent-sub-tour");
    this.docentSubStop = document.getElementById("docent-sub-stop");
    this.docentSubText = document.getElementById("docent-sub-text");
    this.docentVoiceBtn = document.getElementById("docent-voice-btn");
    this.docentLeaveBtn = document.getElementById("docent-leave-btn");

    // Inspect curatorial panel
    this.inspectPanel = document.getElementById("inspect-panel");
    this.inspectArtist = document.getElementById("inspect-artist");
    this.inspectTitle = document.getElementById("inspect-title");
    this.inspectDateMedium = document.getElementById("inspect-date-medium");
    this.inspectDimensions = document.getElementById("inspect-dimensions");
    this.inspectCollection = document.getElementById("inspect-collection");
    this.inspectLicense = document.getElementById("inspect-license");
    this.inspectDescription = document.getElementById("inspect-description");
    this.inspectZoomBadge = document.getElementById("inspect-zoom-badge");
    this.inspectTourNote = document.getElementById("inspect-tour-note");
    this.inspectTourLabel = document.getElementById("inspect-tour-label");
    this.inspectTourTell = document.getElementById("inspect-tour-tell");
    this.inspectConnections = document.getElementById("inspect-connections");
    this.inspectConnectionsList = document.getElementById("inspect-connections-list");
    this.inspectGuideBtn = document.getElementById("inspect-guide-btn");

    // Guided Tours Directory modal
    this.toursOverlay = document.getElementById("tours-overlay");
    this.toursGrid = document.getElementById("tours-grid");
    this.closeToursBtn = document.getElementById("close-tours-btn");
    this.openMapFromToursBtn = document.getElementById("open-map-from-tours-btn");

    this.toastTimer = null;
    this.toursOpen = false;
    this.mapOpen = false;
    this.lastDocentPayload = null;
    this.lastTrackerKey = "";
  }

  syncFloatBadgeVisibility() {
    if (!this.floatModeBadge) return;
    const modalBlocking =
      !this.entryOverlay.classList.contains("hidden") ||
      !this.inspectPanel.classList.contains("hidden") ||
      this.toursOpen ||
      this.mapOpen;
    this.floatModeBadge.classList.toggle("hidden", !this.floatModeActive || modalBlocking);
  }

  setFloatMode(active) {
    this.floatModeActive = Boolean(active);
    this.syncFloatBadgeVisibility();
  }

  hideEntry() {
    this.entryOverlay.classList.add("hidden");
    this.crosshair.classList.remove("hidden");
    this.tourTrackerPill.classList.remove("hidden");
    this.syncFloatBadgeVisibility();
  }

  showEntry() {
    this.entryOverlay.classList.remove("hidden");
    this.crosshair.classList.add("hidden");
    this.lookPrompt.classList.add("hidden");
    this.tourTrackerPill.classList.add("hidden");
    this.setDocentSubtitle(null);
    this.syncFloatBadgeVisibility();
  }

  setMapVisibleState(modalOpen) {
    this.mapOpen = Boolean(modalOpen);
    if (modalOpen) {
      this.crosshair.classList.add("hidden");
      this.lookPrompt.classList.add("hidden");
      this.docentSubBar.classList.add("hidden");
      this.tourTrackerPill.classList.add("hidden");
      this.lineageLegendPill?.classList.add("hidden");
    } else if (
      this.entryOverlay.classList.contains("hidden") &&
      this.inspectPanel.classList.contains("hidden") &&
      !this.toursOpen
    ) {
      this.crosshair.classList.remove("hidden");
      this.tourTrackerPill.classList.remove("hidden");
      if (this.lastDocentPayload) {
        this.docentSubBar.classList.remove("hidden");
      }
    }
    this.syncFloatBadgeVisibility();
  }

  setHoveredTarget(artworkRec, personRec = null, streamInfo = null) {
    if ((!artworkRec && !personRec && !streamInfo) || !this.inspectPanel.classList.contains("hidden")) {
      this.crosshair.classList.remove("active-target");
      this.lookPrompt.classList.add("hidden");
      this.lookPrompt.classList.remove("stream-hover", "stream-in", "stream-out");
      this.lookPromptSub?.classList.add("hidden");
      return;
    }
    this.crosshair.classList.add("active-target");
    this.lookPrompt.classList.remove("stream-hover", "stream-in", "stream-out");

    if (artworkRec) {
      if (this.lookPromptKey) this.lookPromptKey.textContent = "Click / E";
      this.lookPromptTitle.textContent = artworkRec.artwork.title || "Untitled";
      this.lookPromptSub?.classList.add("hidden");
    } else if (personRec) {
      if (this.lookPromptKey) this.lookPromptKey.textContent = "Click / E";
      if (personRec.role === "docent") {
        this.lookPromptTitle.textContent = `Follow ${personRec.tour.docentName} · ${personRec.tour.shortTitle || personRec.tour.title}`;
      } else {
        this.lookPromptTitle.textContent = "Chat with Museum Visitor";
      }
      this.lookPromptSub?.classList.add("hidden");
    } else if (streamInfo) {
      const isOut = streamInfo.dir === "out";
      this.lookPrompt.classList.add("stream-hover", isOut ? "stream-out" : "stream-in");
      if (this.lookPromptKey) {
        this.lookPromptKey.textContent = `Click / E · Visit ${streamInfo.targetArtist}`;
      }
      this.lookPromptTitle.textContent = `${streamInfo.fromArtist} → ${streamInfo.toArtist} · ${streamInfo.label}`;
      if (this.lookPromptSub) {
        this.lookPromptSub.textContent = streamInfo.note;
        this.lookPromptSub.classList.remove("hidden");
      }
    }
    this.lookPrompt.classList.remove("hidden");
  }

  setInspectState(active, artwork, tourInfo = null, displayScale = 1, onVisitConnection = null, worldManager = null) {
    if (!active || !artwork) {
      this.inspectPanel.classList.add("hidden");
      this.inspectTourNote.classList.add("hidden");
      this.inspectConnections?.classList.add("hidden");
      this.setGuideSpeaking(false);
      if (this.entryOverlay.classList.contains("hidden") && !this.toursOpen) {
        this.crosshair.classList.remove("hidden");
        this.tourTrackerPill.classList.remove("hidden");
        if (this.lastDocentPayload) {
          this.docentSubBar.classList.remove("hidden");
        }
      }
      this.syncFloatBadgeVisibility();
      return;
    }

    this.crosshair.classList.add("hidden");
    this.lookPrompt.classList.add("hidden");
    this.docentSubBar.classList.add("hidden");
    this.tourTrackerPill.classList.add("hidden");
    this.syncFloatBadgeVisibility();

    this.inspectArtist.textContent = artwork.artist || "Unknown Artist";
    this.inspectTitle.textContent = artwork.title || "Untitled";

    const parts = [];
    if (artwork.date) parts.push(artwork.date);
    if (artwork.medium) parts.push(artwork.medium);
    this.inspectDateMedium.textContent = parts.join(" · ");

    const wCm = Math.round(artwork.widthCm * 10) / 10;
    const hCm = Math.round(artwork.heightCm * 10) / 10;
    const scaleNote = displayScale < 0.97 ? ` · shown at ${Math.round(displayScale * 100)}% of true size to fit the wall` : "";
    const sizeLabel = artwork.dimensionsEstimated ? "Size (estimated)" : "Actual size";
    this.inspectDimensions.textContent = `${sizeLabel}: ${wCm} × ${hCm} cm${scaleNote}`;
    this.inspectCollection.textContent = artwork.collection || "The Infinite Gallery";
    if (this.inspectLicense) {
      const credit = artwork.credit || "";
      const licenseLabel = artwork.license || (!artwork.isStreamed ? "Public Domain" : "");
      const licenseUrl = artwork.licenseUrl || "";
      const licenseHtml =
        licenseLabel && /^https?:\/\//i.test(licenseUrl)
          ? `<a href="${esc(licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(licenseLabel)}</a>`
          : esc(licenseLabel);
      const partsHtml = [];
      if (credit) partsHtml.push(esc(credit));
      if (licenseHtml) partsHtml.push(licenseHtml);
      if (partsHtml.length > 0) {
        this.inspectLicense.innerHTML = partsHtml.join(" · ");
        this.inspectLicense.classList.remove("hidden");
      } else {
        this.inspectLicense.textContent = "";
        this.inspectLicense.classList.add("hidden");
      }
    }
    this.inspectDescription.textContent = artwork.description || "";
    this.inspectZoomBadge.textContent = "1.0×";

    if (tourInfo) {
      this.inspectTourLabel.textContent = `◈ ${tourInfo.docentName} · ${tourInfo.shortTitle}`;
      this.inspectTourTell.textContent = tourInfo.authenticTell;
      this.inspectTourNote.classList.remove("hidden");
    } else {
      this.inspectTourNote.classList.add("hidden");
    }

    if (this.inspectConnections && this.inspectConnectionsList) {
      const conns = Array.isArray(artwork.connections) ? artwork.connections : [];
      this.inspectConnectionsList.innerHTML = "";
      if (conns.length > 0) {
        const srcRec = worldManager?.getArtworkRecord?.(artwork.id) || null;
        const srcSector = Number.isInteger(srcRec?.sector) ? srcRec.sector : artwork.sector;
        const srcRing = Number.isInteger(srcRec?.ring) ? srcRec.ring : artwork.ring;

        const inbound = conns.filter((c) => c.dir !== "out" && MASTERPIECE_BY_ID.has(c.targetId));
        const outbound = conns.filter((c) => c.dir === "out" && MASTERPIECE_BY_ID.has(c.targetId));

        const buildItem = (conn) => {
          const target = MASTERPIECE_BY_ID.get(conn.targetId);
          const targetRec = worldManager?.getArtworkRecord?.(target.id) || null;
          const targetSector = Number.isInteger(targetRec?.sector) ? targetRec.sector : target.sector;
          const targetRing = Number.isInteger(targetRec?.ring) ? targetRec.ring : target.ring;
          const hasZone = Number.isInteger(targetSector) && Number.isInteger(targetRing);
          const sameBay =
            hasZone &&
            Number.isInteger(srcSector) &&
            Number.isInteger(srcRing) &&
            srcSector === targetSector &&
            srcRing === targetRing;
          const targetZone = hasZone ? getCylinderZone(targetSector, targetRing) : null;
          const galleryText = sameBay
            ? "This Bay"
            : targetZone
              ? `${targetZone.sectorName} · ${targetZone.eraLabel}`
              : "";

          const isOut = conn.dir === "out";
          const arrow = isOut ? "→" : "←";
          const li = document.createElement("li");
          li.className = `inspect-conn-item ${isOut ? "dir-out" : "dir-in"}`;
          li.innerHTML = `
            <div class="inspect-conn-top">
              <span class="inspect-conn-label">${arrow} ${esc(conn.label)}</span>
              ${onVisitConnection && (targetRec || hasZone) ? `<button type="button" class="inspect-conn-btn">${sameBay ? "Look →" : "Visit →"}</button>` : ""}
            </div>
            <p class="inspect-conn-target"><em>${esc(target.title)}</em> · ${esc(target.artist)}${galleryText ? `<span class="inspect-conn-gallery">(${esc(galleryText)})</span>` : ""}</p>
            <p class="inspect-conn-note">${esc(conn.note)}</p>
          `;
          const btn = li.querySelector(".inspect-conn-btn");
          if (btn && onVisitConnection) {
            btn.addEventListener("click", (e) => {
              e.stopPropagation();
              onVisitConnection(target.id);
            });
          }
          return li;
        };

        const INITIAL_PER_GROUP = 4;
        const appendGroup = (title, dirClass, items) => {
          if (items.length === 0) return;
          const headingLi = document.createElement("li");
          headingLi.className = "inspect-conn-group-header";
          headingLi.innerHTML = `<span class="lineage-dot ${dirClass}"></span><span>${esc(title)}</span><span class="inspect-conn-group-count">${items.length}</span>`;
          this.inspectConnectionsList.appendChild(headingLi);

          const overflowEls = [];
          items.forEach((conn, idx) => {
            const el = buildItem(conn);
            if (idx >= INITIAL_PER_GROUP) {
              el.classList.add("hidden");
              overflowEls.push(el);
            }
            this.inspectConnectionsList.appendChild(el);
          });

          if (overflowEls.length > 0) {
            const moreLi = document.createElement("li");
            moreLi.className = "inspect-conn-more-row";
            const moreBtn = document.createElement("button");
            moreBtn.type = "button";
            moreBtn.className = "inspect-conn-more-btn";
            let expanded = false;
            const syncLabel = () => {
              moreBtn.textContent = expanded
                ? "Show fewer"
                : `Show ${overflowEls.length} more ${title.toLowerCase()}…`;
            };
            syncLabel();
            moreBtn.addEventListener("click", (e) => {
              e.stopPropagation();
              expanded = !expanded;
              for (const el of overflowEls) {
                el.classList.toggle("hidden", !expanded);
              }
              syncLabel();
            });
            moreLi.appendChild(moreBtn);
            this.inspectConnectionsList.appendChild(moreLi);
          }
        };

        appendGroup("Influenced by", "in", inbound);
        appendGroup("Inspired", "out", outbound);

        this.inspectConnections.classList.toggle("hidden", this.inspectConnectionsList.children.length === 0);
      } else {
        this.inspectConnections.classList.add("hidden");
      }
    }

    this.inspectPanel.classList.remove("hidden");
    this.syncFloatBadgeVisibility();
  }

  setZoom(factor) {
    this.inspectZoomBadge.textContent = `${factor.toFixed(1)}×`;
  }

  updateTourTracker(tracker) {
    if (!tracker || !tracker.following) {
      if (this.lastTrackerKey !== "idle") {
        this.lastTrackerKey = "idle";
        this.tourTrackerBtn.classList.remove("following");
        this.trackerArrowWrap.classList.add("hidden");
        this.trackerDistBadge.classList.add("hidden");
        this.trackerMainText.textContent = `${tracker?.docentCount || 4} Guided Tours`;
      }
      return;
    }

    const status = tracker.waiting ? "Waiting for you" : tracker.wingName;
    const key = `${tracker.tourIndex}:${status}:${tracker.distanceM}:${tracker.relAngleDeg}`;
    if (key === this.lastTrackerKey) return;
    this.lastTrackerKey = key;

    this.tourTrackerBtn.classList.add("following");
    this.trackerArrowWrap.classList.remove("hidden");
    this.trackerDistBadge.classList.remove("hidden");
    this.trackerArrowSvg.style.transform = `rotate(${tracker.relAngleDeg}deg)`;
    this.trackerMainText.textContent = `${tracker.firstName} · ${status}`;
    this.trackerDistBadge.textContent = `${tracker.distanceM}m`;
  }

  setDocentSubtitle(payload) {
    this.lastDocentPayload = payload;
    if (!payload) {
      this.docentSubBar.classList.add("hidden");
      return;
    }
    this.docentSubName.textContent = payload.docentName;
    this.docentSubTour.textContent = payload.tourTitle;
    if (payload.thresholdLabel) {
      this.docentSubStop.textContent = `⇄ ${payload.thresholdLabel}`;
      this.docentSubStop.classList.add("threshold");
    } else {
      const yr = payload.artworkYear ? ` (${payload.artworkYear})` : "";
      this.docentSubStop.textContent = `Stop ${payload.stopNum}/${payload.totalStops} · ${payload.artworkTitle}${yr}`;
      this.docentSubStop.classList.remove("threshold");
    }
    this.docentSubText.textContent = payload.beatText;
    this.setVoiceEnabled(Boolean(payload.voiceEnabled));
    this.docentLeaveBtn.classList.toggle("hidden", !payload.isFollowing);

    if (this.inspectPanel.classList.contains("hidden") && !this.toursOpen) {
      this.docentSubBar.classList.remove("hidden");
    }
  }

  setVoiceEnabled(enabled) {
    this.docentVoiceBtn.textContent = enabled ? "N · Voice On" : "N · Voice Off";
    this.docentVoiceBtn.classList.toggle("active", Boolean(enabled));
    if (!enabled) {
      this.setDocentSpeaking(false);
    }
  }

  setDocentSpeaking(speaking) {
    if (this.docentVoiceEq) {
      this.docentVoiceEq.classList.toggle("speaking", Boolean(speaking));
    }
  }

  setGuideSpeaking(speaking) {
    if (!this.inspectGuideBtn) return;
    this.inspectGuideBtn.textContent = speaking ? "G · Stop Guide" : "G · Audio Guide";
    this.inspectGuideBtn.classList.toggle("active", Boolean(speaking));
  }

  openTours(toursState, onSelectTour, onLeaveTour) {
    this.toursOpen = true;
    this.renderTours(toursState, onSelectTour, onLeaveTour);
    this.toursOverlay.classList.remove("hidden");
    this.setMapVisibleState(true);
  }

  closeTours() {
    this.toursOpen = false;
    this.toursOverlay.classList.add("hidden");
    this.setMapVisibleState(false);
  }

  renderTours(toursState, onSelectTour, onLeaveTour) {
    this.toursGrid.innerHTML = "";
    for (const tour of toursState) {
      const card = document.createElement("article");
      card.className = `tour-card${tour.isFollowing ? " following" : ""}`;
      if (tour.accentHex) {
        card.style.borderTopColor = tour.accentHex;
      }

      const stopsHtml = tour.stops
        .map((s) => {
          const yearHtml = s.year ? `<span class="tour-stop-year">${esc(s.year)}</span>` : "";
          const bridgeHtml = s.nextThreshold
            ? `<li class="tour-threshold-step"><span>⇄ ${esc(s.nextThreshold)}</span></li>`
            : "";
          return `<li class="tour-stop-item${s.isCurrent ? " current" : ""}"><span class="tour-stop-dot"></span><span class="tour-stop-title">${esc(s.title)}</span>${yearHtml}</li>${bridgeHtml}`;
        })
        .join("");

      const statusVerb = tour.state === "LECTURING" ? "Lecturing at" : "Crossing toward";
      const arcHtml =
        tour.eraSpan || tour.routeArc
          ? `<p class="tour-arc-line">${esc(tour.eraSpan)}${tour.eraSpan && tour.routeArc ? " · " : ""}${esc(tour.routeArc)}</p>`
          : "";

      card.innerHTML = `
        <div>
          <div class="tour-card-top">
            <div>
              <p class="tour-docent-kicker">◈ ${esc(tour.docentName)}</p>
              <h3 class="tour-card-title">${esc(tour.title)}</h3>
              ${arcHtml}
            </div>
            <span class="tour-dist-pill">${tour.isFollowing ? "Following · " : ""}${tour.distanceM}m</span>
          </div>
          <p class="tour-location-line">Now in <strong>${esc(tour.currentWingName)}</strong> · ${esc(statusVerb)} <em>${esc(tour.currentArtworkTitle)}</em></p>
          <ul class="tour-stops-list">${stopsHtml}</ul>
        </div>
        <div class="tour-card-actions">
          <button type="button" class="btn-meet-tour">${tour.isFollowing ? "Teleport to Docent" : "Meet Docent & Follow"}</button>
          ${tour.isFollowing ? '<button type="button" class="btn-leave-tour">Leave Tour</button>' : ""}
        </div>
      `;

      const meetBtn = card.querySelector(".btn-meet-tour");
      meetBtn.addEventListener("click", () => onSelectTour(tour.tourIndex));

      const leaveBtn = card.querySelector(".btn-leave-tour");
      if (leaveBtn) {
        leaveBtn.addEventListener("click", () => onLeaveTour());
      }

      this.toursGrid.appendChild(card);
    }
  }

  updateLineageLegend(state) {
    if (!this.lineageLegendPill) return;
    const hideForOverlay =
      !this.entryOverlay.classList.contains("hidden") ||
      !this.inspectPanel.classList.contains("hidden") ||
      this.toursOpen ||
      !this.docentSubBar.classList.contains("hidden");

    if (!state || !state.enabled || !state.visible || hideForOverlay) {
      if (this.lastLineageKey !== "hidden") {
        this.lastLineageKey = "hidden";
        this.lineageLegendPill.classList.add("hidden");
      }
      return;
    }

    const key = `${state.artworkTitle}|${state.inbound.join(",")}|${state.outbound.join(",")}`;
    if (key === this.lastLineageKey) {
      this.lineageLegendPill.classList.remove("hidden");
      return;
    }
    this.lastLineageKey = key;

    const formatList = (names) => {
      if (names.length <= 5) return names.join(", ");
      return `${names.slice(0, 5).join(", ")} +${names.length - 5}`;
    };

    const parts = [`<span class="lineage-pill-title">${esc(state.artworkTitle)}</span>`];
    if (state.inbound.length > 0) {
      parts.push(
        `<span class="lineage-pill-tag"><span class="lineage-dot in"></span><strong>Influenced by:</strong> ${esc(formatList(state.inbound))}</span>`
      );
    }
    if (state.outbound.length > 0) {
      parts.push(
        `<span class="lineage-pill-tag"><span class="lineage-dot out"></span><strong>Inspired:</strong> ${esc(formatList(state.outbound))}</span>`
      );
    }
    parts.push(`<span class="lineage-pill-kbd">Aim at stream · L cycle</span>`);

    this.lineageLegendPill.innerHTML = parts.join("");
    this.lineageLegendPill.classList.remove("hidden");
  }

  showToast(message, durationMs = 2800) {
    this.statusToast.textContent = message;
    this.statusToast.classList.remove("hidden");
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.statusToast.classList.add("hidden");
    }, durationMs);
  }
}
