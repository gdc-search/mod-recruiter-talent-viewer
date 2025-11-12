"use strict";


WorldTownScreenHireDialogModule.prototype.createDIV_ = WorldTownScreenHireDialogModule.prototype.createDIV;
WorldTownScreenHireDialogModule.prototype.createDIV = function (_parentDiv)
{
    this.createDIV_(_parentDiv);
    this.mDetailsPanel.BackgroundContainer = this.mDetailsPanel.CharacterBackgroundTextScrollContainer;

    this.mDetailsPanel.AdditionalBackgroundPanel = $('<div class="additional-background-panel"/>');
    var labelAttribute = $('<div class="label title-font-normal font-bold font-bottom-shadow font-color-title">Attributes</div>');
    var labelBackground = $('<div class="label title-font-normal font-bold font-bottom-shadow font-color-title">Story</div>');
    this.mDetailsPanel.CandidateAttributesPanel = $('<div class="candidate-attribute-panel"/>');
    this.mDetailsPanel.CandidateAttributesPanelRows = [];

    var createAttributeProgressBarPanel = function(iconPath) {
        var panel = $('<div class="attrib-progress-bar-container" />')

        var iconContainer = $('<div class="l-attrib-icon-container"/>')
        var iconImage = $('<img/>');
        iconImage.attr('src', Path.GFX + iconPath);
        iconContainer.append(iconImage);

        var progressContainer = $('<div class="r-attrib-progressbar-container"/>')
        var progressBar = $('<div class="attrib-progressbar"></div>');
        var progressText = $('<div class="attrib-progress-text text-font-small font-color-progressbar-label"></div>');
        progressContainer.append(progressBar);
        progressContainer.append(progressText);
        
        var talentOverlay = $('<img class="talent"/>');
        panel.append(iconContainer);
        panel.append(progressContainer);
        panel.append(talentOverlay);
        return panel;
    }

    this.mDetailsPanel.PBHitpoints      = createAttributeProgressBarPanel(Asset.ICON_HEALTH);
    this.mDetailsPanel.PBFatigue        = createAttributeProgressBarPanel(Asset.ICON_FATIGUE);
    this.mDetailsPanel.PBResolve        = createAttributeProgressBarPanel(Asset.ICON_BRAVERY);
    this.mDetailsPanel.PBInitiative     = createAttributeProgressBarPanel(Asset.ICON_INITIATIVE);
    this.mDetailsPanel.PBMeleeSkill     = createAttributeProgressBarPanel(Asset.ICON_MELEE_SKILL);
    this.mDetailsPanel.PBRangedSkill    = createAttributeProgressBarPanel(Asset.ICON_RANGE_SKILL);
    this.mDetailsPanel.PBMeleeDefense   = createAttributeProgressBarPanel(Asset.ICON_MELEE_DEFENCE);
    this.mDetailsPanel.PBRangedDefense  = createAttributeProgressBarPanel(Asset.ICON_RANGE_DEFENCE);

    
    var row = $('<div class="attribute-row"/>');
    row.append(this.mDetailsPanel.PBHitpoints);
    row.append(this.mDetailsPanel.PBMeleeSkill);
    this.mDetailsPanel.CandidateAttributesPanel.append(row);

    row = $('<div class="attribute-row"/>');
    row.append(this.mDetailsPanel.PBFatigue);
    row.append(this.mDetailsPanel.PBRangedSkill);
    this.mDetailsPanel.CandidateAttributesPanel.append(row);

    row = $('<div class="attribute-row"/>');
    row.append(this.mDetailsPanel.PBResolve);
    row.append(this.mDetailsPanel.PBMeleeDefense);
    this.mDetailsPanel.CandidateAttributesPanel.append(row);
    
    row = $('<div class="attribute-row"/>');
    row.append(this.mDetailsPanel.PBInitiative);
    row.append(this.mDetailsPanel.PBRangedDefense);
    this.mDetailsPanel.CandidateAttributesPanel.append(row);

    this.mDetailsPanel.AdditionalBackgroundPanel.append(labelAttribute);
    this.mDetailsPanel.AdditionalBackgroundPanel.append(this.mDetailsPanel.CandidateAttributesPanel);
    this.mDetailsPanel.AdditionalBackgroundPanel.append(labelBackground);
    
    this.mDetailsPanel.CharacterBackgroundTextScrollContainer = $('<div class="description-font-medium font-bottom-shadow font-color-description" />');
    this.mDetailsPanel.BackgroundContainer.append(this.mDetailsPanel.AdditionalBackgroundPanel);
    this.mDetailsPanel.BackgroundContainer.append(this.mDetailsPanel.CharacterBackgroundTextScrollContainer);

    this.mDetailsPanel.AdditionalBackgroundPanel.addClass('display-none');
}

WorldTownScreenHireDialogModule.prototype.destroyDIV_ = WorldTownScreenHireDialogModule.prototype.destroyDIV;
WorldTownScreenHireDialogModule.prototype.destroyDIV = function ()
{

    this.mDetailsPanel.PBHitpoints.empty();     this.mDetailsPanel.PBHitpoints.remove();     this.mDetailsPanel.PBHitpoints = null;
    this.mDetailsPanel.PBFatigue.empty();       this.mDetailsPanel.PBFatigue.remove();       this.mDetailsPanel.PBFatigue = null;
    this.mDetailsPanel.PBResolve.empty();       this.mDetailsPanel.PBResolve.remove();       this.mDetailsPanel.PBResolve = null;
    this.mDetailsPanel.PBInitiative.empty();    this.mDetailsPanel.PBInitiative.remove();    this.mDetailsPanel.PBInitiative = null;
    this.mDetailsPanel.PBMeleeSkill.empty();    this.mDetailsPanel.PBMeleeSkill.remove();    this.mDetailsPanel.PBMeleeSkill = null;
    this.mDetailsPanel.PBRangedSkill.empty();   this.mDetailsPanel.PBRangedSkill.remove();   this.mDetailsPanel.PBRangedSkill = null;
    this.mDetailsPanel.PBMeleeDefense.empty();  this.mDetailsPanel.PBMeleeDefense.remove();  this.mDetailsPanel.PBMeleeDefense = null;
    this.mDetailsPanel.PBRangedDefense.empty(); this.mDetailsPanel.PBRangedDefense.remove(); this.mDetailsPanel.PBRangedDefense = null;

    this.mDetailsPanel.CandidateAttributesPanel.children().each(function() { $(this).remove(); });
    this.mDetailsPanel.CandidateAttributesPanel.empty();
    this.mDetailsPanel.CandidateAttributesPanel.remove();
    this.mDetailsPanel.CandidateAttributesPanel = null;

    this.mDetailsPanel.BackgroundContainer.empty();
    this.mDetailsPanel.BackgroundContainer.remove();
    this.mDetailsPanel.BackgroundContainer = null;
    this.destroyDIV_();
}

WorldTownScreenHireDialogModule.prototype.updateDetailsPanel_ = WorldTownScreenHireDialogModule.prototype.updateDetailsPanel;
WorldTownScreenHireDialogModule.prototype.updateDetailsPanel = function(_element)
{
    if (_element !== null && _element.length > 0)
    {
        var data = _element.data('entry');
        if(data['IsTryoutDone'] || !data['RequireTryout'])
        {
            this.mDetailsPanel.AdditionalBackgroundPanel
                .removeClass('display-none')
                .addClass('display-block');
                var attr = data['Attributes'];
                this.updateProgressBar(this.mDetailsPanel.PBHitpoints,     attr['Hitpoints']['min'],     attr['Hitpoints']['max'],     attr['Hitpoints']['val'],     attr['Hitpoints']['talent']);
                this.updateProgressBar(this.mDetailsPanel.PBFatigue,       attr['Fatigue']['min'],       attr['Fatigue']['max'],       attr['Fatigue']['val'],       attr['Fatigue']['talent']);
                this.updateProgressBar(this.mDetailsPanel.PBResolve,       attr['Resolve']['min'],       attr['Resolve']['max'],       attr['Resolve']['val'],       attr['Resolve']['talent']);
                this.updateProgressBar(this.mDetailsPanel.PBInitiative,    attr['Initiative']['min'],    attr['Initiative']['max'],    attr['Initiative']['val'],    attr['Initiative']['talent']);
                this.updateProgressBar(this.mDetailsPanel.PBMeleeSkill,    attr['MeleeSkill']['min'],    attr['MeleeSkill']['max'],    attr['MeleeSkill']['val'],    attr['MeleeSkill']['talent']);
                this.updateProgressBar(this.mDetailsPanel.PBRangedSkill,   attr['RangedSkill']['min'],   attr['RangedSkill']['max'],   attr['RangedSkill']['val'],   attr['RangedSkill']['talent']);
                this.updateProgressBar(this.mDetailsPanel.PBMeleeDefense,  attr['MeleeDefense']['min'],  attr['MeleeDefense']['max'],  attr['MeleeDefense']['val'],  attr['MeleeDefense']['talent']);
                this.updateProgressBar(this.mDetailsPanel.PBRangedDefense, attr['RangedDefense']['min'], attr['RangedDefense']['max'], attr['RangedDefense']['val'], attr['RangedDefense']['talent']);

        }
        else
        {
            this.mDetailsPanel.AdditionalBackgroundPanel
                .removeClass('display-block')
                .addClass('display-none');
        }
    }
    this.updateDetailsPanel_(_element);
}

WorldTownScreenHireDialogModule.prototype.updateProgressBar = function(container, min, max, val, talent)
{
    var newWidth = ((val-min) / (max-min)) * 100;
    var progressBar = container.find('.attrib-progressbar:first');
    var progressText = container.find('.attrib-progress-text:first');
    var talentOverlay = container.find('.talent');
    progressBar.css('width', newWidth + '%');
    progressText.text('' + val + '/' + max);

    
    if(talent > 0)
    {
        talentOverlay.attr('src', Path.GFX + 'ui/icons/talent_' + talent + '.png');
	    talentOverlay.css({ 'width': '3.6rem', 'height': '1.8rem' });
        talentOverlay.removeClass('display-none');
    }
    else
    {
        talentOverlay.addClass('display-none');
    }
}