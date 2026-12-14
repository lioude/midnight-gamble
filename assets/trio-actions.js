// Keep each action's three visits together. Only joint rounds count towards a repeat.
const scene=(id,zh,en,variants)=>({
  id,name:{zh,en},visitCount:variants.length,
  story:(a,b,visit=0)=>render(variants[visit]??variants[0],[a,b])
});
export const trioActions=[
  scene('kissing','三人环抱深吻','Three-way kissing',[
    ["{a}一把把你按到墙上深吻。你刚偏过脸换气，{b}就凑了上来。两边的鼻尖碰了一下，{a}索性托起你的下巴，让你仰着脸接住这个吻。等你亲回去，才发现{b}攥着你衣领的手已经松了，掌心贴在你颈侧，底下的脉搏一下比一下快。", "{a} backs you against the wall in a deep kiss. As you turn for air, {b} leans in. Noses bump until {a} tips your chin up to meet the kiss. When you kiss back, the hand gripping your collar settles against your neck, right over your racing pulse."],
    ["你坐下来把{b}揽到膝上，吻得太急，嘴唇让牙齿磕了一下。{a}听见你吸气，低下头轻轻亲了亲那一点。{b}也跟着放轻了力气。后来你闭着眼睛，凭着唇上那一阵阵细微的刺痒，竟能分清这次吻你的是谁。", "You pull {b} onto your lap. Teeth catch your lip in the rush. Hearing your sharp breath, {a} bends to kiss the sore spot. {b} grows gentler too. Eyes closed, you find you can tell the two kisses apart by the faint tingle each leaves behind."],
    ["这回是你先把{a}吻得往后仰。{b}从背后接住人，脸也凑了过来。你们轮流吻着彼此，起初还舍得分开换气，后来连那一点空隙都被追上来的吻填满了。最后你舌尖发麻，嗓子干得说不出话，左右两边的胸口还贴着你一起一伏。", "This time you kiss {a} into a backward lean. {b} catches them and leans in too. Kisses travel around the three of you, chasing each other into every pause for breath. Your tongue tingles and your throat is too dry for words. On either side you can still feel a chest rising and falling."]
  ]),
  scene('outercourse','三人隔衣磨蹭','Clothed rubbing',[
    ["谁都没急着把最后一层衣物脱掉。{a}屈起膝盖抵住你，你顺着那股劲往后一靠，正好贴进{b}怀里。起初衣料还滑得开，出了汗便紧贴在腰上，每蹭一下都带着热。等你们松开彼此，三个人的衣摆已经卷到了一起。", "Nobody rushes to shed the last layer. A bent knee from {a} nudges you back into the arms of {b}. At first the fabric slides, then sweat makes it cling, warm with every rub. When you part, all three shirts have rolled up together."],
    ["{b}坐在沙发沿上，你侧坐过去，隔着牛仔裤磨了没几下，腿根就被硬硬的裤缝硌得发疼。{a}看你皱眉，扶着你的腰帮你转了个方向。你再往前蹭，碰到的只剩柔软的棉布。刚才一直悬着的脚跟终于落了地。", "You settle sideways against {b} on the edge of the sofa. A denim seam soon chafes your thigh. Seeing you wince, {a} steadies your waist while you turn. The next slide meets only soft cotton. Your heels finally come down to the floor."],
    ["你和{a}隔着薄薄的布料来回磨蹭，越急越容易错开。{b}从后面拢住你俩，跟着你的呼吸慢慢摇。你试着也慢下来，这次从头到尾都贴得严严实实。停下时你还伏在{a}肩上，后背那件衬衫已经湿透了。", "You and {a} rub together through thin cloth, slipping past each other whenever you hurry. {b} gathers you both close and rocks in time with your breathing. You slow to match and stay snug against each other to the end. Your shirt is soaked through when you rest against {a}."]
  ]),
  scene('handjob','三人手交配合','Coordinated hand stimulation',[
    ["手交刚开始，{a}倒在掌心的润滑还有点凉。你打了个激灵，{b}就把手覆上来，陪你一起把那点凉意搓热。起初两只手一前一后总撞到指节，后来一只放松，另一只刚好接上。等你从那阵酥麻里缓过来，三个人的手还交叠着。", "The lubricant in {a}’s palm feels cold at the start of the handjob. You shiver. {b} covers your hand and helps warm it. Knuckles bump at first, then one grip eases just as the next takes over. The tingling fades before the three of you untangle your hands."],
    ["{b}嫌你们手上太快，握住{a}的手腕，带着放慢了几下。你看见{a}手背上绷起的筋渐渐平下去，自己也松了劲。这一轮手交到最后，谁都没再催，倒是最先喊慢的{b}喘得一句话都接不上。", "“Slower.” During the handjob {b} guides {a} by the wrist for a few strokes. Seeing the tendons ease under the skin, you loosen your own grip. Nobody hurries again. By the end it’s {b}, the one who asked to slow down, who can barely catch a breath."],
    ["手交做到一半，{a}的拇指突然抽了一下。你马上接过来，{b}一边配合你，一边替{a}揉开酸胀的虎口。过了好一阵，一只暖烘烘的手重新贴上你的手背。最后几下是你们一起收的尾，松手时你指尖还有点抖。", "Halfway through the handjob a thumb cramps. You take over while {b} keeps pace and massages the ache out of {a}’s hand. A warm palm eventually settles on yours again. All three of you finish together. Your fingertips still tremble when you let go."]
  ]),
  scene('fingering','三人指交爱抚','Coordinated fingering',[
    ["指尖刚碰上去，{a}就听见你吸了口气。{b}以为力气重了，赶紧停住。你摇摇头，牵着那只手回到原处。还是刚才那几下轻轻的按揉，这回{a}贴着你听得分明，你每次呼气都比上一次长。到最后，你整个人都松了下来。", "At the first touch of fingertips {a} hears your sharp breath. Thinking the pressure too firm, {b} stops. You shake your head and guide the hand back. With each gentle circle, {a} can hear you breathe out a little longer. At last you relax completely."],
    ["这次爱抚，{b}先把指甲藏进掌心，拿指腹在你手腕内侧试了试轻重。你说再轻点，{a}也跟着试了一遍。等那双手真的贴近，细细的痒意顺着脊背往上爬。你不自觉地缩起肩膀，{b}便把手停在原处，等那阵战栗过去。", "Before the caresses begin, {b} curls the nails away to test the pressure of fingertips on your wrist. “Lighter.” {a} tries too. When the touch comes closer a shiver climbs your spine. Your shoulders rise and {b} holds still until it passes."],
    ["你闭着眼感受那一下一下的指腹按压，{a}一停，{b}便接着轻抚。起先你还能听出谁在你耳边换气，后来连自己的呼吸都乱了。等你低声说够了，两边同时收了手。脚趾这才慢慢舒展开，床单上还留着几道深褶。", "Eyes closed, you follow each press of fingertips. As {a} pauses, {b} takes up the caress. At first you can tell who’s breathing by your ear, then lose track even of your own breath. Both stop at your quiet “Enough.” Your toes uncurl, leaving deep creases in the sheet."]
  ]),
  scene('blowjob_condom','三人戴套口交','Group oral sex with condoms',[
    ["草莓味的套一拆开，甜味就散了出来。口交时{a}伏得低，你刚想往前凑，{b}就托住你的后颈，让你不用一直悬着头。换过新套，{a}照着刚才的样子接替了{b}。等你们抬起脸，三个人的呼吸里都带着淡淡的草莓味。", "The condom smells of strawberries. During oral sex {a} leans low and {b} cradles your neck as you lean closer, taking the strain off your shoulders. After a fresh condom, {a} returns the favour to {b}. When you lift your faces, all three of you carry a trace of strawberry on your breath."],
    ["这回戴套口交，{b}刚低下头，额发就垂下来遮住了眼睛。你伸手拨开，才看见{b}一直在看你。{a}替你把那绺头发拢住，腾出手来的你轻轻碰了碰{b}的脸。换了新套再继续时，先前躲闪的目光一直留到了最后。", "As {b} dips down during protected oral sex, a fringe falls across the eyes. You brush it aside and catch a steady gaze. {a} holds the hair back so you can stroke a cheek. You pause for a fresh condom. This time nobody looks away, right to the end."],
    ["戴套口交到中途，你听见{a}喉间一声轻咳，三个人都停了下来。{b}扶着{a}坐直，你一下一下顺着背，直到那口气喘匀。{a}自己拆了新套，点头示意还想继续。后半段每次抬头换气，你们都等彼此缓过来，最后从容地收了尾。", "A small cough from {a} brings protected oral sex to a pause. {b} helps {a} sit up while you rub their back until breathing settles. It’s {a} who opens a fresh condom and nods to continue. From then on you give each other time for every breath and finish unhurriedly."]
  ]),
  scene('cunnilingus_dam','三人隔膜口交','Group cunnilingus with dams',[
    ["你和{a}各捏住口交膜的一角，冰凉的薄膜刚贴上去，膝盖就下意识并了起来。{b}用掌心把膜焐暖了些。等隔着膜传来的温热一点点盖过凉意，紧绷的腿终于松开。换人时换了新膜，这次你记得先把手心搓热。", "You and {a} each hold a corner of the dental dam. Knees draw together at the chill. {b} warms the film between two palms. As the warmth of mouths through the dam replaces the cold, tense legs relax. At the switch you remember to warm your hands before opening a fresh dam."],
    ["隔膜口交时，{b}忽然按住你手背。你低头一看，薄膜边上起了道褶，随着每一下动作擦得皮肤发红。{a}和你一人牵住一边，把那道褶理平。换过新膜再来，{b}紧皱的眉头渐渐舒展，末了还在你掌心轻轻捏了一下。", "During oral sex with a dam, {b} touches your hand. A crease in the film has rubbed a red mark. You and {a} take an edge each to smooth it out. After a fresh dam the frown on {b}’s face gradually clears. A soft squeeze of your palm closes the round."],
    ["这次口交隔着薄膜，连呼出的热气都能觉出来。{a}故意停了停，听你急促的呼吸慢下来，才又凑近。换到{b}那边，你刚铺好新膜，{a}已经俯到你耳边，低声带着你一吸一呼。到最后，三个人竟同时长长地吐了口气。", "Even a breath feels warm through the dental dam. {a} pauses until your breathing slows, then leans close again. As you open a fresh dam for {b}, a quiet voice from {a} guides you through the next few breaths. All three of you end on one long sigh."]
  ]),
  scene('blowjob_raw','三人无套口交','Group oral sex without condoms',[
    ["这轮口交没戴套。{a}才俯下身，你就听到{b}低低说了声“慢点”。你以为是在提醒你，偏过头才发现{b}连耳根都红透了。{a}应声缓下来，你也跟着放轻了动作。直到最后，{b}攥着你肩头的手才一根指头一根指头地松开。", "No condom this time. As {a} bends down for oral sex, you hear a low “Slower” from {b}. You think it’s meant for you until you turn and see those scarlet ears. You ease up together with {a}. Only at the end does the grip on your shoulder release, finger by finger."],
    ["无套口交时，你跪得久了，小腿酸得发颤。{b}察觉你一直在往下滑，坐到你身后让你靠着。你终于能松开撑在床边的手，替{a}把沾在唇边的发丝拨开。{a}抬起脸在你指尖亲了一下，这一轮便停在那个吻上。", "Your calves shake after kneeling through oral sex without a condom. Feeling you slip, {b} sits behind you so you can lean back. With your hands free of the bed frame, you brush a stray hair from the lips of {a}. A kiss on your fingertip brings the round to a close."],
    ["这回无套口交，{a}每次抬脸换气，{b}都会低下头去迎。你夹在中间，听得见两个人的呼吸一声赶着一声，自己也跟着急了。后来你先退开一点，{b}才发现你已经喘得说不出话。三个人额头挨着额头，等最急的那阵心跳缓了下去。", "During oral sex without a condom, each time {a} lifts up for air, {b} dips down to meet them. Caught between two quickening breaths, you start to hurry too. You draw back and {b} sees you’re breathless. Foreheads touching, you wait out the hardest pounding of your heart."]
  ]),
  scene('vaginal_condom','三人换位阴道交 · 戴套','Group vaginal sex · With condoms',[
    ["戴好套开始阴道交，{a}紧紧攥着床单，{b}见状，伸手握住了那只手。原本还想逞强的{a}很快就乱了呼吸，额头抵着{b}的肩膀缓了好一会儿。换过新的安全套后，轮到{b}，刚才被照顾的{a}反过来搂住了对方。床板咚咚响个不停，最后三个人浑身是汗，抱在一块大喘气。", "As vaginal sex begins with a condom, {b} takes the hand {a} has clenched in the sheet. The brave front gives way to ragged breaths, forehead resting on a waiting shoulder. After a fresh condom it’s {b}’s turn, and {a} returns the embrace. The bed rattles until all three of you collapse together, sweating and panting."],
    ["这轮戴套阴道交，你和{b}侧身挨着，起初谁都没敢动得太快。你腰背悬着，没几下就酸了。{a}坐近些让你靠住，你顺势转了个角度，{b}也跟着贴紧。换位换了新套，刚才费劲才找到的角度，{b}扶着你的腰一下就帮你找回来了。你舒服得闭上眼，直到结束都没再睁开。", "You and {b} start vaginal sex with a condom lying side by side, both taking it slowly. Your back soon aches without support. {a} moves in behind you and you turn until {b} fits close. After a switch and a fresh condom, {b} guides your waist straight back to that angle. Your eyes slip shut and stay closed to the end."],
    ["戴套阴道交刚开始，{a}还贴在你耳边，低声数着床头撞墙的声响。数到七，声音就断了。{b}俯过来亲了亲{a}汗湿的鬓角，陪你们缓了片刻。换上新套再继续，你听见{b}从八往下数。这次连十都没数到，余下的全成了断断续续的喘息。", "As vaginal sex with a condom begins, {a} counts the knocks of the headboard against the wall into your ear. The voice breaks at seven. {b} kisses a damp temple while you catch your breath. After a fresh condom you hear {b} pick up at eight. You never reach ten. All that’s left is uneven breathing."]
  ]),
  scene('vaginal_raw','三人换位阴道交 · 无套','Group vaginal sex · Without condoms',[
    ["这次阴道交没戴套。{a}搂紧你的脖子，你俩刚一贴紧，{b}就感觉到你背上猛地绷了一下。那只手顺着你的脊背慢慢往下捋，你才把憋住的那口气吐出来。换过位置，你也这样安抚着{b}。最后{a}的脸还埋在你颈窝里，一口一口的热气烫得你耳根发红。", "No condom for vaginal sex. As {a} wraps both arms around your neck, {b} feels your back go rigid. A palm travels slowly down your spine and you let out the breath you were holding. After the switch you do the same for {b}. By the end, warm breaths from {a} against your neck have turned your ears red."],
    ["无套阴道交时，{b}一直盯着你看。你被看得有点发慌，动作一急，膝盖就往外滑。{a}赶紧扶住你，{b}也坐起来贴着你，轻声说刚才那样就好。你试着把节奏放回去，这回{b}终于闭上了眼。换位之后再睁开，眼底已经蒙了层水汽。", "During vaginal sex without a condom, {b} holds your gaze. You hurry under the scrutiny and a knee slips. {a} steadies you. Sitting up close, {b} whispers that the earlier pace felt good. You find it again and those eyes finally close. When they open after the switch they’re shining with tears."],
    ["你们侧躺着开始了这轮无套阴道交。{a}贴着你胸口，嫌你心跳太快，掌心压在上面迟迟没挪开。{b}隔着那只手也来听。等你换过身，耳朵恰好贴上{b}胸前，才听见另一阵又急又重的心跳。到最后你们都不动了，那两阵声音还在争先恐后地响。", "You lie on your sides for vaginal sex without a condom. Feeling your heart race, {a} leaves a palm against your chest. {b} listens over it. At the switch your ear lands against the chest of {b} and another pounding pulse fills your head. Even after all movement stops, the two hearts keep racing."]
  ]),
  scene('anal_condom','三人换位肛交 · 戴套','Group anal sex · With condoms',[
    ["戴套肛交前，{a}挤足了润滑。才刚开始，你就听见一声压低的闷哼。{b}连忙扶住你俩，三个人停下来，等彼此都说舒服了才继续。换位时换了新套，这回你先放慢，{a}也松开了紧咬的牙关。结束时你肩上还留着几枚浅浅的指印。", "{a} makes sure there’s plenty of lubricant before anal sex with a condom. A muffled sound brings you to a pause. {b} supports you both until everyone is comfortable continuing. After a fresh condom at the switch you slow down first and {a} unclenches a tense jaw. Faint fingerprints linger on your shoulder afterwards."],
    ["这回戴套肛交，你撑着床沿，手臂没多久就开始打颤。{b}挨过来让你把重量交过去，{a}等你靠稳了，才一点点跟上你的节奏。换过新套，轮到你从身后托住{a}。等三个人一块躺下去，你终于知道刚才{b}为什么连说话都费劲了。", "Your arms tremble against the edge of the bed during anal sex with a condom. {b} takes your weight. Only once you’re steady does {a} match your pace. A fresh condom later you’re the one supporting {a} from behind. When you all lie down, you understand why {b} could barely speak earlier."],
    ["戴套肛交时，{a}说想侧过身。你们停下来，{b}替你俩腾出地方，又把滑到床边的润滑递过来。侧身以后，{a}终于不用一直弓着背，连声音都舒展开了。换位换了新套，三个人仍旧侧躺着，结束时谁也舍不得从这团暖意里抽身。", "During anal sex with a condom, {a} asks to turn sideways. You pause while {b} makes room and passes the lubricant. No longer curled tight, even the voice of {a} softens. You change places and condoms but stay on your sides. Afterwards nobody wants to leave that pocket of warmth."]
  ]),
  scene('anal_raw','三人换位肛交 · 无套','Group anal sex · Without condoms',[
    ["这轮肛交不用套，{b}特意问了两遍，你和{a}都点了头。开始时谁也没急着往下走，{a}每呼出一口气，你们才慢慢动一下。后来那口气越拖越长，{b}也跟着放松了肩膀。到最后，你靠着两个人缓了半天，才从耳边那阵嗡鸣里听清自己的名字。", "{b} checks twice before you and {a} agree to anal sex without a condom. Nobody hurries. You move a little with each exhale from {a}. As those breaths lengthen, the shoulders of {b} relax too. Afterwards you lean against them both until you can hear your name through the ringing in your ears."],
    ["无套肛交到一半，{a}在你肩上轻拍了一下。你马上停住，{b}俯下身问怎么了。原来{a}想自己掌握快慢。你们换了位置，这回每一次停顿都由{a}自己决定。等到最后那一下轻拍落下来，你和{b}已经很自然地一起停了。", "Halfway through anal sex without a condom, {a} taps your shoulder. You stop and {b} leans down to ask what’s wrong. It turns out {a} wants to set the pace. You switch places and leave every pause up to {a}. At the final tap you and {b} come to a stop together."],
    ["无套肛交刚开始，你听见{b}叫你的名字，声音哑得厉害。你低下头去听，才知道{b}想让你抱紧些。{a}从另一侧环住你们，原本一直往下滑的身体终于有了支撑。你们只继续了一小会儿。松开胳膊时，三个人贴在一起的地方全是汗。", "As anal sex without a condom begins, {b} calls your name in a hoarse voice. You lean closer to hear a request to hold tighter. {a} wraps both of you up from the other side and you finally stop slipping. You continue only a little longer. When you let go, every patch of skin that touched is damp."]
  ]),
  scene('frottage','三人肌肤相贴互蹭','Skin-to-skin frottage',[
    ["{a}把腿挤进你两膝之间，三个人光着身子贴紧，皮肤一碰上，凉得你往后缩了一下。{b}在身后稳稳接住你，掌心抵着你的腰，带你往前蹭。没一会儿三个人就都出了汗。刚才还发凉的那块皮肤，现在贴着你烫得厉害。", "{a} slips a thigh between your knees. The first chill of bare skin makes you draw back. {b} catches you from behind, a palm at your waist guiding you forward to rub together. Soon all three of you are sweating. That same cool patch of skin now feels almost hot against you."],
    ["你往上蹭时{b}偏偏往下迎，头几次总错开半寸。{a}让你俩都靠过来，一手扶住一个人的腰。跟着那双手的起落，汗湿的皮肤终于贴实了。你本来还想再快一点，{b}已经腿软得站不住，三个人抱成一团坐回了床上。", "You slide up as {b} moves down, missing by an inch every time. {a} draws you close, one hand on each waist. Following the rise and fall of those hands, your damp skin finally slides flush together. You want to go faster but the knees of {b} buckle and you all sink onto the bed in a tangle."],
    ["{b}靠在床头，你和{a}从两边贴过去。你故意慢了半拍，{a}果然跟着你的腰往回追，三个人一下挤得更紧。越往后身上越滑，到最后你索性搂住两人的肩，任由那点来回的摩擦慢下来。停了好一会儿，胸口还留着一片火辣辣的热。", "With {b} against the headboard, you and {a} press in from either side. You lag half a beat and {a} follows your hips back, drawing all three tighter. Skin grows slippery. You loop your arms around both shoulders and let the friction dwindle. Your chest stays flushed long afterwards."]
  ]),
  scene('cunnilingus_raw','三人无套 69 互口','Group 69 without barriers',[
    ["你和{a}一上一下侧躺着无套互口，{b}从旁托住你悬空的腿。起初你还得分神撑着，等{b}把你接稳，才发现{a}已经迁就着你慢了好几次。轮到你和{b}互口，{a}也照样伸手来托。结束时三双腿还交叠在一起。", "You and {a} lie head to toe for mutual oral sex without a barrier while {b} supports your raised leg. Once you stop bracing yourself, you notice how often {a} has slowed to accommodate you. When you turn to meet {b}, it’s {a} who takes the weight. All six legs are still intertwined at the end."],
    ["这回无套互口，{b}先拉你侧过身。你每停下来换一口气，{b}也会跟着停，弄得你俩总在等对方。{a}看明白了，贴着你耳朵说：“你先。”后来换成你和{a}，你也学会了先给个信号。最后那次两个人同时抬头，已经是心照不宣地想歇了。", "This time {b} draws you onto your side for mutual oral sex without barriers. Whenever you pause to breathe, the two of you end up waiting on each other. “You first,” whispers {a}. By the time you turn to {a}, you know to give a cue. When both heads lift together at the end, it’s because you’re ready to rest."],
    ["三个人挨得太近，无套互口时，你一屈膝就碰到了{a}的下巴。{b}往后让了一点，你们顺势斜着躺开。原先一直拧着的腰松下来，你和{a}才渐渐合拍。换到{b}那边，刚才腾出来的空当刚好够你翻身。收尾时你已经累得连腿都懒得收回来了。", "During mutual oral sex without barriers you bend a knee and bump {a} under the chin. {b} shifts back so you can stretch out diagonally. With your back untwisted you find a rhythm with {a}. The gap leaves just enough room to roll towards {b}. By the end you’re too tired even to pull your legs back in."]
  ]),
  scene('mutual_oral_mm','三人侧卧无套互口','Side-lying mutual oral sex without condoms',[
    ["{a}起先还想跟你比谁撑得久。两个人头脚相反地躺下无套互口，没一会儿他就先抬起头，喘得肩膀直抖。{b}接过他的位置，才发现你也没好到哪儿去。等你们都缓过来，{a}伸手把你俩搂回身边，谁也没再提输赢。", "At first {a} wants to see who can last longer. Lying head to toe for mutual oral sex without condoms, he’s soon the first to lift his head, shoulders shaking for breath. Taking his place, {b} finds you just as winded. Once you’ve recovered, {a} draws you both in. Nobody mentions winning again."],
    ["无套互口时，{b}的胡茬蹭得你大腿直发痒。你一缩腿，{a}就察觉了，低声问你想不想换边。你点头翻过去，和{a}刚贴上，{b}已经伸手替你揉了揉刚才蹭红的地方。等那阵痒终于消下去，你们也尽兴地停了下来。", "Stubble from {b} tickles your thigh during mutual oral sex without condoms. You draw back and {a} quietly offers to switch sides. You nod and roll towards him. As you settle together, {b} rubs the reddened spot. By the time the tickle fades, you’re ready to stop, satisfied."],
    ["你和{a}侧躺着无套互口，谁也不想让对方一直撑着脖子，越挪越往床沿靠。{b}一把捞住你的腰，你这才发现半个肩膀都悬空了。你借力翻回床中央，和{b}换了个方向继续。这次{a}横躺在外边，直到你们尽兴，他的胳膊还牢牢圈着你俩。", "During mutual oral sex without condoms you and {a} try to spare each other a sore neck and inch towards the edge. Only when {b} catches your waist do you notice one shoulder hanging free. You roll back to the middle and turn the other way with {b}. This time {a} lies along the edge, arms around you both long after you finish."]
  ]),
];

// The first shared action gets one exchange. Later rounds go straight into the scene.
const openings={
  unfathomable:['{a}没动，墙上的影子却先挨了过来。','{a} stays still. A shadow on the wall draws closer first.'],
  synthetic:['{a}把掌心翻给你看，温度刚好和你一样。','{a} turns a palm up to yours, matching your warmth exactly.'],
  chill:['{a}笑着问：“就我一个人紧张吗？”','{a} grins. “Am I the only one nervous?”'],
  guarded:['{a}等你点了头，才把门轻轻掩上。','Only after you nod does {a} ease the door shut.'],
  proud:['{a}偏要你亲口说一遍，今晚想让两个人都留下。','{a} wants to hear you say it out loud. You want them both to stay.'],
  reckless:['{a}先吻了你一下，转头又朝{b}伸出手。','{a} steals a quick kiss and reaches out to {b}.'],
  transactional:['“说好了，谁也别晾着谁。”{a}看着你俩，等到两声答应。','“Nobody gets left out.” {a} waits for two yeses.'],
  naive:['{a}第一次当着另一个人的面叫你小名，叫完自己先红了脸。','{a} blushes at using your pet name in front of someone else for the first time.']
};
const replies={
  unfathomable:['{b}哼出一串忽快忽慢的调子。你听了几秒才认出来，那是你自己的心跳。','{b} hums an uneven tune. It takes a moment to recognise your own heartbeat.'],
  synthetic:['{b}学着你的样子深吸了一口气，连最后那点颤音都一模一样。','{b} mirrors your deep breath, down to the little catch at the end.'],
  chill:['{b}自然地往旁边让了让，给你留出两个人中间的位置。','{b} makes room for you between them.'],
  guarded:['直到你把手递过去，{b}才松开一直攥着的袖口。','Only when you offer your hand does {b} let go of a tightly gripped cuff.'],
  proud:['{b}抬起下巴迎上你的目光，耳朵却一点点红了。','{b} meets your gaze with chin high and ears slowly turning pink.'],
  reckless:['{b}干脆一手一个，把你和{a}都拉近了。','{b} pulls you and {a} close, one in each arm.'],
  transactional:['“谁想缓缓都能喊停。”{b}等你和{a}都答应了才坐近。','“Anyone can call a break.” {b} waits for you and {a} to agree before settling closer.'],
  naive:['{b}试探着勾住你的小指，你回勾了一下，手心才被整个握住。','{b} tentatively hooks your little finger. You hook back and a whole hand closes around yours.']
};
function render(pair,names){
  const format=(text,locale)=>text.replace(/\{([ab])\}/g,(_,key)=>names[key==='a'?0:1][locale]);
  return {zh:format(pair[0],'zh'),en:format(pair[1],'en')};
}
// Keep the more forward guest in the lead role for the entire sequence.
// The original seats, contact sources and identity-based opening lines stay fixed.
const initiative={guarded:0,naive:1,chill:2,transactional:3,proud:4,reckless:5};
export function trioStory(option,names,rounds,partners=[]){
  const shared=rounds.filter(r=>r.target==='both');
  const prior=shared.filter(r=>r.choice===option.id).length;
  const lead=initiative[partners[1]?.personality]>initiative[partners[0]?.personality]?1:0;
  const body=option.story(names[lead],names[1-lead],prior);
  const intro=openings[partners[0]?.personality],reply=replies[partners[1]?.personality];
  if(shared.length||!intro||!reply) return body;
  const a=render(intro,names),b=render(reply,names);
  return {zh:a.zh+b.zh+'\n'+body.zh,en:a.en+' '+b.en+'\n'+body.en};
}

const finales=[
  ["你才松开怀里的{a}，{b}就低下头吻了你。原本只打算亲一下，分开时你却听见自己问：“还想继续吗？”两个人都说想。你们又挨到一块，这一次，你和两人都有了无防护接触。等床头那阵有一下没一下的轻响彻底停了，{a}还在一下一下亲你汗湿的额头。", "You’ve barely let go of {a} when {b} bends to kiss you. It was meant to be one kiss, but you hear yourself asking if they want to keep going. Both say yes. You draw together for unprotected contact with both partners. Long after the last soft knock of the headboard, {a} is still kissing your damp forehead."],
  ["{b}躺在你身边，手指顺着你胳膊上的压痕慢慢划过去。你怕痒，往{a}那边躲，三个人又滚到了一处。你们商量好再来一次。先是{a}，接着是{b}，这一次你和两人都没有使用防护。到最后你累得翻不动身，那根手指再划回来，只轻轻勾住了你的小指。", "A finger from {b} traces a crease on your arm. You squirm towards {a} and tumble together again. You all agree to one more unprotected round, first with {a} and then with {b}. By the end you’re too tired to roll over. The returning finger settles into the crook of your little finger."],
  ["“刚才你叫我名字的时候，我还想再听一遍。”{a}说得很轻，{b}却听见了，贴着你耳边把自己的名字也念了一次。三个人都愿意再继续，你和两人又有了一次无防护接触。起初你还能把名字叫得清清楚楚，后来声音越来越哑。最后你只动了动嘴唇，两边却同时应了你一声。", "“I wanted to hear you say my name again,” murmurs {a}. Hearing it, {b} whispers another name into your ear. You all agree to continue and you have unprotected contact with both partners. At first you say each name clearly, then your voice grows rough. At the end you only move your lips. Both answer anyway."]
];
export const trioFinales=finales.map(pair=>names=>render(pair,names));

// {a} initiates the event and {b} is the other guest, regardless of portrait order.
const transitions={
  leave:{
    title:['第三轮 · 先走一步','Round 3 · Heading home'],
    effect:['{a}已离场，最后一轮只和{b}互动。','{a} has left. Spend the last round with {b}.'],
    button:['送到门口','Walk them to the door'],
    scenes:[
      ['“我以为第二次你会叫我。”{a}已经穿好了外套。你想解释，{a}却只是摇摇头，跟你和{b}各道了声晚安。','“I thought you’d ask me the second time.” Coat already on, {a} shakes off your explanation and says good night to you and {b}.'],
      ['第二轮结束，{a}先站了起来。“你们继续吧，我不想再等了。”{b}帮忙递过外套，{a}接过来，径直走向门口。','At the end of round two, {a} stands up. “Go ahead. I’m done waiting.” {b} hands over a coat and {a} heads for the door.'],
      ['{a}看了眼时间：“说好大家一起，结果我等了两轮。”你和{b}都没接上话。{a}收好手机，朝你们挥了挥手。','“I thought we’d all be together. I’ve waited two rounds.” Neither you nor {b} finds a reply. {a} pockets the phone and waves goodbye.'],
      ['你回头找{a}，才发现桌边的位置已经空了。“车到了。”{a}在门边朝你们笑了笑。{b}陪你走过去，三个人在门口道了别。','You turn towards an empty chair. “My ride’s here.” {a} smiles from the doorway. You and {b} walk over to say goodbye.']
    ]
  },
  encore:{
    title:['第二轮 · 再陪我一会儿','Round 2 · Stay a little longer'],
    effect:['本轮继续和{a}单独互动，行动由你选择。','This round stays with {a}. You choose the action.'],
    button:['那就再陪你一会儿','A little longer, then'],
    scenes:[
      ['你刚要起身，{a}就勾住了你的小指。你回过头，那点力气立刻松了。“我还想跟你待一会儿。”{b}听见了，往旁边挪了挪。你坐回去，这次{a}握住了你整只手。','As you get up, {a} hooks your little finger, then lets go when you turn. “I’d like a little more time with you.” {b} slides over to make room. When you sit back down, {a} takes your whole hand.'],
      ['“刚才一直是你带着我。”{a}还没喘匀，就坐直了身子，“这次换我来，好不好？”你刚点头，{b}便松开了挽着你的胳膊。{a}这才俯到你耳边，说起刚才没好意思开口的念头。','“You took the lead last time.” Still breathless, {a} sits up. “Can I try?” You nod and {b} unlinks an arm from yours. Only then does {a} whisper the idea that felt too bold to say before.'],
      ['{a}把你叫住，转头去问{b}：“再借我一轮，行吗？”{b}看了你一眼，等你点头才应了声好。刚才还一副十拿九稳的样子，这会儿{a}牵住你的手，掌心全是汗。','“One more round together?” {a} asks {b} to wait. Only when you nod does {b} agree. For all that confidence, the palm {a} slips into yours is damp.'],
      ['你替{a}拂开贴在额前的头发，手收回来时，脸颊又轻轻贴了上来。{b}看懂了，笑着把位置让出来。你问还想不想继续，{a}没再躲开你的目光：“想，还是跟你。”','You brush damp hair from the forehead of {a}. A cheek follows your retreating palm. {b} smiles and makes room. When you ask about continuing, {a} meets your eyes. “Yes. With you again.”']
    ]
  },
  switch:{
    title:['第三轮 · 这回轮到我了','Round 3 · My turn'],
    effect:['本轮由{a}接替{b}，你只能选择与{a}的行动。','{a} takes over from {b}. Choose an action with {a} this round.'],
    button:['转身面向{a}','Turn to {a}'],
    scenes:[
      ['你连着两次都选了{b}。直到听见身后衣料窸窣作响，你才发现{a}已经坐到了床沿。“你还记得我也在吗？”你叫了声名字，{a}这才回头。{b}松开手，留给你们一点独处的时间。','Twice you chose {b}. Fabric rustles behind you. Only then do you notice {a} at the edge of the bed. “Remember me?” At the sound of their name, {a} turns. {b} lets go to give you some time alone.'],
      ['{b}才刚松开你，{a}就坐到了你面前。“等两回了。这回你看着我。”声音比平时低了些。你转过身，{a}却先深吸了一口气，像是把这句话在心里练了很久。','The moment {b} lets go, {a} sits in front of you. “I’ve waited twice. Look at me this time.” The voice is lower than usual. As you turn, {a} takes a deep breath, as if those words took a lot of rehearsing.'],
      ['“我数过了，两次。”{a}朝{b}伸出两根手指，又把目光转向你，“剩下这次，能不能只留给我？”{b}往后靠了靠。你把手递过去，{a}攥了两轮的衣角终于松开了。','“I counted. Twice.” {a} holds up two fingers to {b}, then looks at you. “Can I have this last one to myself?” As {b} leans back, you offer a hand. {a} finally lets go of a crumpled hem.'],
      ['你还在和{b}说话，忽然听见{a}轻声叫你。第一声你没听清，第二声近得就在耳边。“今晚我还没单独跟你说过一句话。”{b}拍拍你的肩，示意你过去。这次你把身子整个转向了{a}。','While you’re talking to {b}, someone calls your name. You miss it the first time. The second comes close to your ear. “I haven’t had a moment alone with you tonight,” says {a}. A touch from {b} sends you over. This time you turn all the way around.']
    ]
  },
  merge:{
    title:['第三轮 · 不甘被冷落','Round 3 · Left out'],
    effect:['本轮锁定「三人一起」，由你选择共同的行动。','Only group actions are available this round. You choose which one.'],
    button:['看来今晚没那么简单……','So that’s how tonight is going…'],
    scenes:[
      ['第二回结束，{a}已经抱着胳膊坐了好一阵。“你们是不是忘了今晚还有我？”{b}听出那点委屈，先往旁边挪了挪。你也伸出手，{a}这才靠过来，坐进你们留出的空隙里。','By the end of the second round, {a} has been sitting with arms folded for a while. “Did you forget I was here?” Hearing the hurt, {b} moves over. You reach out too, and {a} finally settles into the space between you.'],
      ['{a}挨到你面前，刚开口说“这回该我了”，却看见{b}还牵着你的手。停了片刻，{a}把另一只手伸向{b}：“那就别松开了，一起？”你点点头，{b}也握了上去。','“My turn,” begins {a}, then notices {b} still holding your hand. After a pause, {a} holds a hand out to {b}. “Keep holding on, then. Together?” You nod, and {b} takes it.'],
      ['“两次都选了{b}，这回你打算怎么补偿我？”{a}直直看着你。你刚想让出身边的位置，{a}却摇头，指了指你和{b}中间。{b}先笑着让开半边：“早说呀。”','“You picked {b} twice. How will you make that up to me?” asks {a}. When you offer the place at your side, {a} points between you and {b} instead. “You only had to ask.” Smiling, {b} makes room.'],
      ['你回过头，恰好撞上{a}没来得及收回的目光。{b}也顺着你看过去，轻轻问：“刚才就想过来了吗？”{a}点了头。你和{b}一人递出一只手，这一次，{a}两只都牵住了。','You turn and catch {a} watching. Following your gaze, {b} asks softly, “Have you wanted to join us all along?” A nod. You and {b} each offer a hand. This time {a} takes both.']
    ]
  },
  finale:{
    title:['特别第四轮 · 意犹未尽','Bonus round 4 · Not quite over'],
    effect:['本轮自动结算，你将与两人发生无防护接触。','This round resolves automatically with unprotected contact with both guests.'],
    button:['看完这一夜的故事','See how the night ends'],
    scenes:[
      ['你问要不要就到这儿。{a}低头想了一会儿，反过来问：“要是我说还想多待一会儿呢？”{b}也没有起身。你们三个对望了几秒，谁也没再提散场的事。','You ask if it’s time to call it a night. After a pause, {a} asks, “What if I wanted to stay a little longer?” {b} stays put too. The three of you exchange a look. Nobody mentions leaving again.'],
      ['“先别走。”{a}这回叫住的是你们两个。{b}回过头，和你交换了一个眼神。原来在你以为今晚就这样结束的时候，另外两个人也都在等谁先开口。','“Don’t go yet.” This time {a} means both of you. {b} turns and meets your eyes. Just when you thought the night was over, it turns out all three of you were waiting for someone to speak.'],
      ['{a}一直等到房间静下来，才问你和{b}：“要是还有一次，你们愿意留下来吗？”你们几乎同时说了愿意。{a}原本坐得笔直，听到回答才慢慢靠回你们身边。','In the quiet, {a} asks you and {b}, “Would you stay for one more?” Your two answers come almost in unison. Only then does {a} relax and lean back beside you.'],
      ['{a}轻声说，刚才三个人挨在一起的那会儿，时间过得太快了。{b}看着你，像是在等你说句话。你承认自己也舍不得结束。那句话刚落下，两边的人就都靠近了些。','“That went by too fast,” says {a}, remembering the three of you close together. {b} waits for your answer. You admit you don’t want it to end either. Both edge a little closer.']
    ]
  }
};

export const transitionGroups=Object.entries(transitions).map(([id,event])=>({
  id,title:{zh:event.title[0],en:event.title[1]},count:event.scenes.length
}));

export function trioTransition(kind,partners,names,actor,rng){
  const event=transitions[kind],guest=partners[actor];
  const cast=[names[actor],names[1-actor]];
  const preferred={guarded:0,naive:0,reckless:1,proud:2,transactional:2,chill:3}[guest.personality];
  // Give the matching scene one extra ticket, keeping all four possible.
  const ticket=Math.floor(rng()*(event.scenes.length+(preferred===undefined?0:1)));
  const scene=event.scenes[ticket]??event.scenes[preferred];
  return {storyId:kind+'-'+event.scenes.indexOf(scene),title:render(event.title,cast),subtitle:render(event.effect,cast),message:render(scene,cast),
    partnerName:cast[0],partnerPhoto:guest.photos?.[0],customNextButtonLabel:render(event.button,cast)};
}

// The last visible result owns the closing line, even when rounds 3 and 4
// were resolved together. Derive it from saved choices without another roll.
export function trioClosing(t,index,names){
  if(!t.done || index!==t.rounds.length-1) return;
  const last=t.rounds[index], previous=t.rounds[index-1];
  const lead=last.target==='both'
    ? previous?.event==='merge' ? 1-previous.target
      : Number(initiative[t.partners[1].personality]>initiative[t.partners[0].personality])
    : last.target;
  const line=(zh,en)=>render([zh,en],[names[lead],names[1-lead]]);
  if(t.departed!=null) return last.interrupted
    ? line('{a}见你愣住，马上松了手。走廊里早没了脚步声，屋里只剩你们两个。{a}陪你坐了一会儿，等你点头才起身开灯。','{a} lets go when you freeze. The footsteps in the hall have long since faded. It’s just the two of you now. {a} sits with you until you nod, then turns on the light.')
    : line('你下意识往门口看了一眼。{a}顺着你的目光望过去，轻轻捏了捏你的手指：“不用等了，刚才走的时候，钥匙都还给我了。”摊开的手心里，果然躺着一把小小的铜钥匙。','You glance at the door. {a} follows your gaze and gently squeezes your fingers. “No need to wait. I got the key back before we were left alone.” Sure enough, a little brass key rests in that open palm.');
  if(last.interrupted) return line('刚才那一下打断了你们，{a}先往后让了让。{b}见你还绷着肩，低声问：“今晚就到这儿，好吗？”你点点头，三个人这才慢慢松开了手。','The interruption makes {a} draw back. Seeing your shoulders still tense, {b} asks softly, “Shall we call it a night?” You nod, and the three of you slowly let go.');
  if(last.finale) return line('天快亮了，{a}伸手去挡窗帘缝里漏进来的光，胳膊才抬到一半就酸得落回你肩上。{b}替你们把帘子拉严，回来时声音也哑了：“刚才是谁说，还有力气走回去的？”你往里挪了挪，给{b}留出原来那个位置。','Daylight slips through the curtains. {a} tries to shade your eyes, but the tired arm drops back onto your shoulder. {b} draws the curtains and comes back sounding hoarse. “Who said we still had the legs to walk home?” You shift over to make room for {b} again.');
  if(previous?.event==='switch') return line('刚才还抢着要你看过来的{a}，这会儿倒先避开了你的眼睛。{b}在旁边轻声问：“等了那么久，就没话跟人家说？”{a}耳根一红，贴近你小声补了一句：“有啊。下次先看我。”','After working so hard to get your attention, {a} is the first to look away. “All that waiting and now you’ve got nothing to say?” {b} murmurs. Ears turning pink, {a} leans in. “I do. Look at me first next time.”');
  if(previous?.event==='merge') return line('刚挤进来时，{a}还得伸手把你的脸转过去。这会儿你正看着{a}，倒是{b}在你肩上轻轻敲了两下。你刚要回头，{a}已经笑着往旁边让了半个身位：“这样呢？这回两个都看得见了吧。”','When {a} first joined in, it took a hand on your cheek to turn you around. Now you’re still looking at {a} when {b} taps your shoulder twice. Before you can turn, {a} shifts over with a smile. “How’s that? Can you see us both now?”');
  if(t.rounds.every(r=>r.target===lead)) return line('你和{a}还靠在一起，直到听见拉链合上的声音才抬头。{b}已经穿好了外套。你刚喊了一声名字，{b}回头看了你一眼：“原来你还记得我叫什么。”{a}搂着你的手也松了下来。','You and {a} are still leaning against each other when a zipper breaks the silence. {b} already has a coat on. You call out, and {b} glances back. “So you do remember my name.” The arm around you loosens.');
  if(last.target!=='both') return line('你靠在{a}肩上，听见{b}压低了声音问：“睡着了？”{a}没出声，只把肩膀往下放了放，好让你枕得舒服些。你忍不住笑了，脸颊一动就露了馅。{a}也跟着笑起来：“醒着就好，我这边都麻了。”','Your head rests on {a}’s shoulder. “Asleep?” {b} whispers. Instead of answering, {a} lowers that shoulder a little to ease your neck. The twitch of your cheek gives away your smile. {a} laughs too. “Good, you’re awake. My whole side’s gone numb.”');
  switch(t.partners[lead].personality){
    case 'guarded': return line('门外忽然响起脚步声，{a}的肩头一下绷紧了。{b}过去看了眼猫眼，回头朝你们摇摇头：“走错层了。”等脚步声远了，{a}才靠回你身边，小声说：“刚才我连气都没敢喘。”','Footsteps outside make {a} tense up. {b} checks the peephole. “Wrong floor.” Only when the footsteps fade does {a} lean back against you. “I was holding my breath the whole time.”');
    case 'proud': return line('你感觉肩头在轻轻发颤，偏偏{a}还说自己一点也不累。{b}没拆穿，只把靠垫递给你。等你垫到{a}身后，那句“我不用”才说了一半，就变成了一声长长的叹息。','You feel a tremor against your shoulder, though {a} insists there’s plenty of energy left. {b} quietly passes you a cushion. As you tuck it behind {a}, “I don’t need—” dissolves into a long sigh.');
    case 'reckless': return line('最先嚷着不许睡的{a}，说着说着声音就低了下去。{b}隔着你递来一个眼神，你们一起屏住呼吸等下半句。等了半天，耳边只传来一声很轻的鼻息。','{a} was the one insisting everyone stay awake. Now the words are trailing off. {b} catches your eye and you both hold your breath for the rest of the sentence. All you hear is a soft little snore.');
    case 'transactional': return line('闹钟一响，{a}准时坐了起来。你以为这是在催你走，连忙腾出手去拿外套，{b}却指了指屏幕。{a}已经把闹钟往后拨了十分钟：“这点时间算我的。缓过来再走。”','At the alarm, {a} sits straight up. You reach for your coat, but {b} points at the screen. {a} has already added ten minutes. “This one’s on me. Catch your breath first.”');
    case 'naive': return line('安静下来以后，{a}才摊开手给你看：“刚才我紧张成这样，你们发现了吗？”掌心还留着几道月牙印。{b}把手也摊在旁边，竟也有两道浅浅的印子。{a}愣了一下，终于笑出了声。','Once it’s quiet, {a} opens a palm. “Could you tell how nervous I was?” There are little crescents in the skin. {b} holds out a hand alongside it, two faint marks still visible. {a} blinks, then finally laughs.');
    default: return line('你刚想抽回胳膊，{a}就睁开眼：“压疼你了？怎么不早说。”{b}帮着抬起枕头，你总算把手抽了出来。指尖又麻又痒，{a}替你揉了好一会儿，直到你能反过来握住那只手。','As you ease your arm free, {a} opens sleepy eyes. “Was I hurting you? You could’ve said.” {b} lifts the pillow so you can pull your hand out. Your fingers prickle. {a} rubs them until you can squeeze back.');
  }
}
