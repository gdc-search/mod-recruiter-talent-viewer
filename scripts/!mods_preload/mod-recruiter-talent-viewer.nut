::ModRecruiterTalentViewer <- {
    UniqueName  = "mod-recruiter-talent-viewer",
    Version     = "1.0.0",
    Description = "Display Attributes and Talents in Recruiting Panel.",

    RequireTryout = false
}

::ModRecruiterTalentViewer.Mod <- ::Hooks.register
(
    ::ModRecruiterTalentViewer.UniqueName,
    ::ModRecruiterTalentViewer.Version,
    ::ModRecruiterTalentViewer.Description
);

::ModRecruiterTalentViewer.Mod.queue(function()
{
    ::Hooks.registerJS ("ui/mod-recruiter-talent-viewer/world_town_screen_hire_dialog_module_expand.js");
    ::Hooks.registerCSS("ui/mod-recruiter-talent-viewer/world_town_screen_hire_dialog_module_expand.css");

    ::ModRecruiterTalentViewer.Mod.hook("scripts/ui/global/data_helper", function(q)
    {
        q.convertEntityHireInformationToUIData = @(__original) function(_entity)
        {
            local background = _entity.getBackground();
            local b = _entity.getBaseProperties();
            local t = _entity.getTalents();
            local c = background.onChangeAttributes();
            
            local attributes = 
            {
                Hitpoints     = { min =  50 + c.Hitpoints[0],     max =  60 + c.Hitpoints[1],     val = b.Hitpoints,     talent = t[this.Const.Attributes.Hitpoints]     },
                Fatigue       = { min =  90 + c.Stamina[0],       max = 100 + c.Stamina[1],       val = b.Stamina,       talent = t[this.Const.Attributes.Fatigue]       },
                Resolve       = { min =  30 + c.Bravery[0],       max =  40 + c.Bravery[1],       val = b.Bravery,       talent = t[this.Const.Attributes.Bravery]       },
                Initiative    = { min = 100 + c.Initiative[0],    max = 110 + c.Initiative[1],    val = b.Initiative,    talent = t[this.Const.Attributes.Initiative]    },
                MeleeSkill    = { min =  47 + c.MeleeSkill[0],    max =  57 + c.MeleeSkill[1],    val = b.MeleeSkill,    talent = t[this.Const.Attributes.MeleeSkill]    },
                RangedSkill   = { min =  32 + c.RangedSkill[0],   max =  42 + c.RangedSkill[1],   val = b.RangedSkill,   talent = t[this.Const.Attributes.RangedSkill]   },
                MeleeDefense  = { min =   0 + c.MeleeDefense[0],  max =   5 + c.MeleeDefense[1],  val = b.MeleeDefense,  talent = t[this.Const.Attributes.MeleeDefense]  },
                RangedDefense = { min =   0 + c.RangedDefense[0], max =   5 + c.RangedDefense[1], val = b.RangedDefense, talent = t[this.Const.Attributes.RangedDefense] }
            };

            local r = __original(_entity);
            r.Attributes <- attributes;
            r.RequireTryout <- ::ModRecruiterTalentViewer.RequireTryout;
            return r;
        };
    });
});